<script lang="ts">
	import type {UiColor, UiLayout, UiSize, UiVariant} from '@fat-fuzzy/ui'

	import {Editor} from '@tiptap/core'
	import {Popover} from '@fat-fuzzy/ui'

	import {defaultOverlayProps} from '#lib/editor/editor-settings.ts'

	let {
		id,
		editor,
		commands,
		size = 'xs',
		color = 'primary',
		variant = 'outline',
		layout = 'stack',
	}: {
		id: string
		editor: Editor
		commands: {[key: string]: boolean}
		size?: UiSize
		color?: UiColor
		variant?: UiVariant
		layout?: UiLayout
	} = $props()
</script>

<Popover id={`${id}-clear-menu`} label="Clear" {...defaultOverlayProps}>
	<div class={`l:${layout}:${size} button-group`}>
		<button
			type="button"
			onclick={() => editor.chain().focus().unsetAllMarks().run()}
			aria-pressed={commands.marks ? 'true' : undefined}
			class={`toggle color:${color} variant:${variant} size:${size} text`}
		>
			Marks
		</button>
		<button
			type="button"
			onclick={() => editor.chain().focus().clearNodes().run()}
			aria-pressed={commands.nodes ? 'true' : undefined}
			class={`toggle color:${color} variant:${variant} size:${size} text`}
		>
			Nodes
		</button>
	</div>
</Popover>
