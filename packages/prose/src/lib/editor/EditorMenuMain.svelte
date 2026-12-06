<script lang="ts">
	import type {
		OverlayProps,
		UiColor,
		UiCoords,
		UiSize,
		UiVariant,
	} from '@fat-fuzzy/ui'
	import type {Snippet} from 'svelte'

	import {Editor} from '@tiptap/core'
	import {Popover, SkipLinks} from '@fat-fuzzy/ui'

	import BlockType from '#lib/editor/menus/BlockType.svelte'
	import FontStyle from '#lib/editor/menus/FontStyle.svelte'
	import Links from '#lib/editor/menus/Links.svelte'
	import Format from '#lib/editor/menus/Format.svelte'
	import Lists from '#lib/editor/menus/Lists.svelte'
	import Clear from '#lib/editor/menus/Clear.svelte'
	import FlowControl from '#lib/editor/menus/FlowControl.svelte'
	import Table from '#lib/editor/menus/Table.svelte'

	import {defaultOverlayProps} from '#lib/editor/editor-settings.js'

	let {
		id,
		skipTo,
		editor,
		commands,
		preset,
		size = 'xs',
		color,
		variant,
		menus,
		onExport,
	}: {
		id: string
		skipTo: string
		editor: Editor
		commands: {[key: string]: boolean}
		preset?: string
		size?: UiSize
		color: UiColor
		variant?: UiVariant
		menus?: {
			options: OverlayProps & {popover?: boolean; coords?: UiCoords}
			menu: Snippet
		}[]
		onExport?: () => void
	} = $props()

	const overlayProps: OverlayProps = $derived({
		id,
		label: 'More',
		color,
		...defaultOverlayProps,
	})
</script>

<menu
	class={`editor-menu l:flex:4xs wrap:reverse ravioli:3xs surface:1:${color} align:start justify:between relative`}
>
	<div class="l:flex:4xs wrap:reverse">
		<SkipLinks id={`skip-links-${id}`} text="Skip to content" href={skipTo} />
		<Popover
			{...overlayProps}
			label="Paragraph"
			coords="top-left"
			id={`toggle-text-menu-${id}`}
		>
			<BlockType {editor} {commands} {size} {color} {variant} preset="full" />
		</Popover>

		<Popover
			{...overlayProps}
			label="Style"
			coords="top-left"
			id={`toggle-style-menu-${id}`}
		>
			<FontStyle {editor} {commands} {size} {color} {variant} preset="full" />
		</Popover>

		<Popover
			{...overlayProps}
			label="Lists"
			coords="top-left"
			id={`toggle-lists-menu-${id}`}
		>
			<Lists {editor} {commands} {size} {color} {variant} />
		</Popover>

		<Format {editor} {size} {color} {variant} preset="full" />

		<Links {editor} {commands} {size} {color} {variant} />

		{#if preset === 'full'}
			<Table {id} {editor} {commands} {size} {color} {variant} />
		{/if}

		<div class="l:flex:4xs">
			<Clear {id} {editor} {commands} {size} {color} {variant} layout="flex" />
			<FlowControl {editor} {commands} {size} {color} {variant} />
		</div>
	</div>

	<div class="l:flex:4xs">
		{#if onExport}
			<div class="button-group">
				<button
					type="button"
					onclick={onExport}
					class={`l:switcher:2xs align:center toggle color:${color} variant:${variant} size:${size} text`}
				>
					Export
				</button>
			</div>
		{/if}

		{#if menus}
			{#each menus as { options, menu }, i (i)}
				{#if options.popover}
					{@const popoverProps = {
						...overlayProps,
						label: options.label,
						coords: options.coords ?? overlayProps.coords,
						id: `toggle-${options.id}`,
					}}
					<Popover {...popoverProps}>
						<!-- FIXME: not responsive + need popover auto-placement -->
						{@render menu()}
					</Popover>
				{:else}
					{@render menu()}
				{/if}
			{/each}
		{/if}
	</div>
</menu>
