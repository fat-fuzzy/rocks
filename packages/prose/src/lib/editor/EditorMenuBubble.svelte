<script lang="ts">
	import type {UiColor, UiSize, UiVariant} from '@fat-fuzzy/ui'
	import {BubbleMenuPlugin} from '@tiptap/extension-bubble-menu'

	import {Editor} from '@tiptap/core'

	import FontLevel from '#lib/editor/menus/FontLevel.svelte'
	import FontStyle from '#lib/editor/menus/FontStyle.svelte'
	import Links from '#lib/editor/menus/Links.svelte'

	let {
		id,
		editor,
		commands,
		size = 'xs',
		color = 'primary',
		variant = 'outline',
	}: {
		id: string
		editor: Editor
		commands: {[key: string]: boolean}
		size?: UiSize
		color?: UiColor
		variant?: UiVariant
	} = $props()

	let bubble: HTMLElement | undefined = $state()

	$effect(() => {
		if (!bubble) {
			return
		}

		editor.registerPlugin(
			BubbleMenuPlugin({
				pluginKey: id,
				editor,
				element: bubble,
				updateDelay: 125,
				options: {autoPlacement: true},
				shouldShow: ({editor, from, to}) => {
					return editor.isEditable && from !== to
				},
			}),
		)

		return () => {
			if (!editor.isDestroyed) {
				editor.unregisterPlugin(id)
			}
		}
	})
</script>

<div
	bind:this={bubble}
	class="bubble surface:0:neutral ravioli:3xs shape:mellow layer:1"
>
	<menu class="l:flex:4xs">
		<FontLevel {editor} {commands} {size} {color} {variant} />
		<FontStyle {editor} {commands} {size} {color} {variant} />
		<Links {editor} {commands} {size} {color} {variant} />

		<button
			type="button"
			onclick={() => editor.chain().focus().unsetAllMarks().run()}
			aria-pressed={commands.marks ? 'true' : undefined}
			class={`toggle color:${color} variant:${variant} size:${size} text shape:mellow`}
		>
			Clear Marks
		</button>
	</menu>
</div>
