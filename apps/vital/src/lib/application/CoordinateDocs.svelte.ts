import type {
	Rank,
	Slug,
	DocLanguage,
	DocMeta,
	DocPath,
	Section,
	Block,
	Prose,
	ContentType,
	NamespaceId,
	Subsection,
} from '#types'

import type {ICoordinateDocs} from '#lib/types/application/index.js'

import type {
	IAggregateDocs,
	IAggregateMetadata,
} from '#lib/types/aggregates/index.js'

import {updateSectionRanks} from '#lib/common/transform/operations-block.js'

/**
 * CoordinateDocs class to manage access to stored docs
 * Maintains a cache of data in memory
 * Sends/receive messages via worker bridge
 */
export default class CoordinateDocs implements ICoordinateDocs {
	aggMetadata: IAggregateMetadata
	aggDocs: IAggregateDocs
	lazyBlocks: {[name: string]: Block} = $state({})
	lazySections: {[name: string]: Section} = $state({})

	constructor(aggMetadata: IAggregateMetadata, aggDocs: IAggregateDocs) {
		this.aggMetadata = aggMetadata
		this.aggDocs = aggDocs
	}

	reset() {
		this.lazyBlocks = {}
		this.lazySections = {}
	}

	isLoading() {
		return this.aggDocs.loading || this.aggMetadata.loading
	}

	getErrorMessage() {
		const errorDocs =
			this.aggDocs.error?.actions.sync !== 'code'
				? this.aggDocs.error?.message
				: undefined
		const errorMetadata =
			this.aggMetadata.error?.actions.sync !== 'code'
				? this.aggMetadata.error?.message
				: undefined
		return errorDocs || errorMetadata
	}

	getErrorDetails() {
		const errorDocs =
			this.aggDocs.error?.actions.sync === 'code'
				? `${this.aggDocs.error?.message}\n ${this.aggDocs.error?.details}`
				: this.aggDocs.error?.details
		const errorMetadata =
			this.aggMetadata.error?.actions.sync === 'code'
				? `${this.aggMetadata.error?.message}\n ${this.aggMetadata.error?.details}`
				: this.aggMetadata.error?.details
		return errorDocs || errorMetadata
	}

	needsAppSync() {
		return (
			this.aggDocs.error?.actions.sync === 'app' ||
			this.aggMetadata.error?.actions.sync === 'app'
		)
	}

	needsDataSync() {
		return (
			this.aggDocs.error?.actions.sync === 'data' ||
			this.aggMetadata.error?.actions.sync === 'data'
		)
	}

	getRoot(): NamespaceId {
		return this.aggDocs.root
	}

	/**
	 * Retrieve prose content content from store
	 * @param path metadata to retrieve file
	 * @param meta content metadata
	 * @returns Prose content or undefined (on Promise resolve)
	 */

	getProse(options: {
		path: DocPath
		meta: DocMeta
	}): Promise<Prose | undefined> {
		return this.aggDocs.getProse(options)
	}

	/**
	 * Get block for options
	 * @param options block to load, blocks to load within blocks
	 * @returns block
	 */
	getBlock(options: {
		language: DocLanguage
		format: Slug
		section: Slug
		name: string
		subsection?: string
	}): Block {
		return this.aggDocs.getBlock(options)
	}

	getBlockMaxRank(options: {block: Block; subsections: Subsection[]}) {
		const {block, subsections} = options

		if (block.group && subsections) {
			const subsection = subsections.find((s) => s.name === block.group)

			if (subsection) {
				const blockFound = subsection.blocks.find((b) => b.name === block.name)
				return blockFound ? blockFound.rank : subsection.blocks.length + 1
			}
		}

		return 1
	}

	lazyLoadBlock(
		dataset: {block?: string; section?: string; subsection?: string},
		language: DocLanguage,
		format: Slug,
		name: Slug,
	) {
		if (!dataset.section || !dataset.block) {
			return
		}

		if (this.lazyBlocks[dataset.block]) {
			return
		}
		if (dataset.block === dataset.section) {
			this.lazySections[dataset.block] = this.aggDocs.getSectionByName({
				language,
				format,
				name,
			})
		} else {
			this.lazyBlocks[dataset.block] = this.aggDocs.getBlock({
				language,
				format,
				section: dataset.section as Slug,
				name: dataset.block,
				subsection: dataset.subsection,
			})
		}
	}

	/**
	 * Create a new Block
	 * @param options block metadata and content
	 */
	async createBlock(options: {
		name: Slug
		title?: string
		group?: string
		rank: Rank
		parent: Slug
		tags: string[]
	}): Promise<{id: string} | void> {
		const languages = this.aggMetadata.base.languages
		const formats = this.aggMetadata.base.formats

		// TODO: enable optional format selection
		for (const language of languages) {
			for (const format of formats) {
				await this.aggDocs.createBlockForLanguageAndFormat({
					...options,
					language,
					format,
				})
			}
		}

		this.aggDocs.loadDocStore()
	}

	/**
	 * Save block content
	 * @param options block metadata and content
	 */
	async saveBlock(options: {
		language: DocLanguage
		format: Slug
		block: Block
		path: DocPath
	}): Promise<{id: string} | void> {
		await this.aggDocs.saveBlock(options)

		this.aggDocs.loadDocStore()
	}

	/**
	 * Delete a Block
	 * @param options block metadata
	 */
	async deleteBlock(options: {
		name: Slug
		content_type: ContentType
		group?: string
		parent: Slug
	}): Promise<{id: string} | void> {
		const languages = this.aggMetadata.base.languages
		const formats = this.aggMetadata.base.formats

		await this.aggDocs.deleteBlock({...options, languages, formats})

		this.aggDocs.loadDocStore()
	}

	getSectionMaxRank(options: {language: DocLanguage; format: Slug}): number {
		const {language, format} = options
		const languageTree = this.aggDocs.content[language]

		if (!languageTree) {
			return 1
		}

		const docTree = languageTree[format]

		if (!docTree) {
			return 1
		}

		return docTree.sections.length + 1
	}

	/**
	 * Get selected section by name for given [language * format]
	 * @param options language, format and name to match
	 * @returns section
	 */
	getSectionByName(options: {
		language: DocLanguage
		format: Slug
		name: Slug
	}): Section | void {
		return this.aggDocs.getSectionByName(options)
	}

	/**
	 * Get all sections
	 * @param options section selection to load, blocks to load within sections
	 * @returns Array: {name, section}[]
	 */
	getSections(options: {language: DocLanguage; format: Slug}): Section[] {
		return this.aggDocs.getSections(options)
	}

	/**
	 * Get a collection of sections for [language * format * given names]
	 * @param options section selection to load, blocks to load within sections
	 * @returns Array: {name, section}[]
	 */
	getSectionsByName(options: {
		language: DocLanguage
		format: Slug
		names: Slug[]
	}): Section[] {
		const {language, format, names} = options
		const sections: Section[] = []

		for (const name of names) {
			const section = this.getSectionByName({language, format, name})

			if (section && !sections.some((s) => s.name === name)) {
				sections.push(section)
			}
		}

		return sections
	}

	/**
	 * @param options section metadata
	 */
	async createSection(options: {
		name: Slug
		title?: string
		rank: Rank
		formats: Slug[]
	}): Promise<{id: string} | void> {
		const {rank} = options

		const languages = this.aggMetadata.base.languages
		const updateRanks: Section[] = updateSectionRanks({
			rank,
			docIndex: $state.snapshot(this.aggDocs.docIndex),
		})

		await this.aggDocs.createSection({
			...options,
			formats: $state.snapshot(options.formats),
			languages: $state.snapshot(languages),
			updateRanks,
		})

		// FIXME: this should be done elsewhere (?)
		// TODO: check: not sure structure.sections are necessary
		await this.aggMetadata.updateDocStructureSections(options)

		this.aggDocs.loadDocStore()
	}
}
