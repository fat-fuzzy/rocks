<script lang="ts">
	import type {UiColor, UiSize, UiVariant} from '@fat-fuzzy/ui'

	import {Editor} from '@tiptap/core'

	let {
		editor,
		commands,
		size = 'xs',
		color = 'primary',
		variant = 'outline',
		preset,
	}: {
		editor: Editor
		commands: {[key: string]: boolean}
		size?: UiSize
		color?: UiColor
		variant?: UiVariant
		preset?: string
	} = $props()
</script>

<div class="l:flex button-group">
	<button
		type="button"
		onclick={() => editor.chain().focus().toggleHeading({level: 1}).run()}
		aria-pressed={commands.h1 ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:type-h1`}
	>
		<span class="sr-only">Heading Level 1</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().toggleHeading({level: 2}).run()}
		aria-pressed={commands.h2 ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:type-h2`}
	>
		<span class="sr-only">Heading Level 2</span>
	</button>

	<button
		type="button"
		onclick={() => editor.chain().focus().toggleHeading({level: 3}).run()}
		aria-pressed={commands.h3 ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:type-h3`}
	>
		<span class="sr-only">Heading Level 3</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().toggleHeading({level: 4}).run()}
		aria-pressed={commands.h4 ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:type-h4`}
	>
		<span class="sr-only">Heading Level 4</span>
	</button>

	{#if preset === 'full'}
		<button
			type="button"
			onclick={() => editor.chain().focus().toggleHeading({level: 5}).run()}
			aria-pressed={commands.h5 ? 'true' : undefined}
			class={`toggle color:${color} variant:${variant} size:${size} svg:type-h5`}
		>
			<span class="sr-only">Heading Level 5</span>
		</button>
	{/if}

	<button
		type="button"
		onclick={() => editor.chain().focus().setParagraph().run()}
		aria-pressed={commands.p ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} font:3xs singleton`}
	>
		P
	</button>
</div>
