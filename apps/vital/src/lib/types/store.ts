import type {Block, Doc, DocLanguage, Section, Slug, Preset} from '#types'

export type DocStore = {
	[language in DocLanguage]?: {
		[format in Slug]?: Doc
	}
}

export interface DocIndex {
	sections: Record<string, Section> // keyed by sectionKey = [group.tag]
	sectionsById: Record<string, Section> // keyed by id
	subsections: Record<
		string,
		{
			name: string
			parent: string
			rank: number
			blocks: Block[]
		}
	> // keyed by name
	blocks: Record<string, Block>
}

export type PresetStore = {
	[name: string]: Preset
}

export interface PresetIndex {
	presets: Record<string, Preset> // keyed by name
}
