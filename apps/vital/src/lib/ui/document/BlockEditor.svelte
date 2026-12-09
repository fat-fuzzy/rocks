<script lang="ts">
	import type {
		FileExt,
		Prose,
		Block,
		DocLanguage,
		Slug,
		InputCheckedTypes,
		CurrentCoordinators,
	} from '#types'

	import {getContext} from 'svelte'
	import prose from '@fat-fuzzy/prose'

	import {applyTags} from '#lib/common/tags.js'
	import DialogDeleteBlock from '#lib/ui/overlays/dialog/DialogDeleteBlock.svelte'
	import SelectTags from '#lib/ui/controls/SelectTags.svelte'
	import type {UiColor, UiCoords, UiSize} from '@fat-fuzzy/ui'

	const {Editor} = prose.editor

	const coordinators: CurrentCoordinators = getContext('currentCoordinators')

	let coordDocs = $derived(coordinators.docs)
	let coordMetadata = $derived(coordinators.metadata)

	let {
		id,
		isTwinLayout,
		content_type,
		parentId,
		name,
		rank,
		group,
		sectionName,
		tags,
		content,
		tagsFound,
		language,
		format,
		color,
	}: {
		isTwinLayout?: boolean
		sectionName: string
		language: DocLanguage
		format: Slug
		color?: UiColor
		tagsFound?: string[]
	} & Block = $props()

	let editorId = $derived(`editor-${name}-${id}`)

	let displayBlock = $state(false)
	let isSkillSet = $derived(tags.find((t) => t === 'skills'))
	let isChlorophyll = $derived(coordDocs.getRoot() === 'chlorophyll')
	let isMainContentBlock = $derived(content_type === 'section')
	let height: UiSize = $derived(
		isSkillSet ? 'xs' : isTwinLayout ? 'xl' : isChlorophyll ? 'sm' : 'xl',
	)

	let block: Block = $derived({
		id,
		rank,
		parentId,
		content_type,
		group,
		name,
		content: {
			html: content.html, // FIXME: sanitize
			json: {},
		},
		tags,
	})

	let menus = $derived.by(() => {
		const _menus = [
			{
				options: {
					id: `tags-${id}`,
					label: 'Tags',
					popover: true,
					coords: 'top-right' as UiCoords,
				},
				menu: blockTags,
			},
			{
				options: {
					id: `delete-block-${id}`,
					label: 'Delete',
				},
				menu: deleteBlock,
			},
		]

		return _menus
	})

	function handleBlur(content: Prose) {
		block.content = content

		let updated = {
			language,
			format,
			path: {
				filename: name,
				filetype: 'json' as FileExt,
				parent: isMainContentBlock ? undefined : sectionName,
			},
			block,
		}

		coordDocs.saveBlock(updated)
	}

	function updateTags(event: Event) {
		const target = event.target as HTMLInputElement
		const value = String(target.value)

		// The actual tag name to update
		if (!value) {
			return
		}

		const type = String(target.type) as InputCheckedTypes

		const updatedTags = applyTags({
			cta: 'save',
			value,
			name: String(target.name),
			type,
			id,
			currentTags: block.tags,
			tagGroups: coordMetadata.getTagGroups(),
		})

		block.tags = updatedTags

		let updated = {
			language,
			format,
			path: {
				filename: name,
				filetype: 'json' as FileExt,
				parent: isMainContentBlock ? undefined : sectionName,
			},
			block,
		}

		coordDocs.saveBlock(updated)
	}

	$effect(() => {
		if (tagsFound?.length) {
			displayBlock = tagsFound.length ? true : false
		} else {
			displayBlock = true
		}
	})
</script>

{#snippet blockTags()}
	<div
		class="l:burrito:4xl scroll:container contain:xs ravioli:3xs l:stack:3xs"
	>
		<SelectTags
			cta="save"
			{id}
			{color}
			size="sm"
			oninput={updateTags}
			value={block.tags}
			tagGroups={coordMetadata.getTagGroups().filter((tg) => {
				if (block.content_type === 'section') {
					return tg.type !== 'radio'
				}
				return tg
			})}
		/>
	</div>
{/snippet}

{#snippet deleteBlock()}
	<DialogDeleteBlock
		id={`dialog-delete-block-${id}`}
		{block}
		{sectionName}
		{coordDocs}
		{coordMetadata}
	/>
{/snippet}

{#if tags.length === 0 || displayBlock}
	{#key editorId}
		<details
			id={`block-${block.name}`}
			data-block={block.name}
			class="l:stack:xs shape:soft"
		>
			<summary
				class="l:flex justify:between align:center w:full raviolink variant:bare surface:1:neutral font:heading font:semibold size:xs font:xs shape:mellow"
			>
				<span>{group ?? 'Default'} > {block.name}</span>
				<div class="l:flex:xs grow justify:end">
					{#if tags?.length}
						<ul class="tags unstyled l:flex:xs l:burrito:3xl justify:end">
							{#each tags as tag, i (i)}
								<li class={`surface:1:${color} shape:pill`}>
									<span class="maki:inline font:xs"> {tag}</span>
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</summary>
			<Editor
				id={editorId}
				type="html"
				preset="full"
				{content}
				color="neutral"
				{height}
				width="2xl"
				onblur={handleBlur}
				{menus}
			/>
		</details>
	{/key}
{/if}
