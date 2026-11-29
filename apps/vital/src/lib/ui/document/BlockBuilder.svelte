<script lang="ts">
	import type {UiColor} from '@fat-fuzzy/ui'
	import type {Block, NamespaceId, RouteNameFor} from '#types'

	import {EscapeHtml} from '@fat-fuzzy/ui'

	import {checkTags} from '#lib/common/tags.js'

	let {
		name,
		group,
		cta,
		tags,
		content,
		selectedTags,
		color,
	}: {
		selectedTags: string[]
		cta: RouteNameFor<NamespaceId>
		group?: string
		color?: UiColor
	} & Block = $props()

	let tagsFound: string[] = $state([])

	let builderId = $derived(`builder-${name}`)

	let html = $derived(content.html)

	$effect(() => {
		if (selectedTags) {
			tagsFound = checkTags(tags, selectedTags)
		}
	})
</script>

{#if tags.length === 0 || tagsFound.length}
	{#if cta !== 'preview'}
		<details
			id={`block-${name}`}
			data-block={name}
			class="l:stack:xs shape:soft"
		>
			<summary
				class="l:flex justify:between align:center w:full raviolink variant:bare surface:1:neutral font:heading font:semibold size:xs font:xs shape:mellow"
			>
				<span>{group ?? 'Default'} > {name}</span>
<<<<<<< HEAD
				<div class="l:flex:xs grow justify:end">
					{#if tags?.length}
						<ul class="tags unstyled l:flex:xs l:burrito:3xl justify:end">
=======
				<div class="grow">
					{#if tags?.length}
						<ul class="tags unstyled l:flex:xs justify:end">
>>>>>>> c09bfc7d4 (🌈 [style+vital] Visualize block tags, improve nested content)
							{#each tags as tag, i (i)}
								<li class={`surface:1:${color} shape:pill`}>
									<span class="maki:inline font:xs"> {tag}</span>
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</summary>

			<EscapeHtml id={builderId} {html} size="2xl" />
		</details>
	{:else}
		<EscapeHtml id={builderId} {html} size="2xl" />
	{/if}
{/if}
