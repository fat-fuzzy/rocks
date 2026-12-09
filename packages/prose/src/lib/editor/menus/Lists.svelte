<script lang="ts">
	import type {UiColor, UiSize, UiVariant} from '@fat-fuzzy/ui'
	import {Editor} from '@tiptap/core'

	let {
		editor,
		commands,
		size = 'xs',
		color = 'primary',
		variant = 'outline',
	}: {
		editor: Editor
		commands: {[key: string]: boolean}
		size?: UiSize
		color?: UiColor
		variant?: UiVariant
	} = $props()
</script>

<div class="l:flex button-group">
	<button
		type="button"
		onclick={() => editor.chain().focus().toggleBulletList().run()}
		aria-pressed={commands.ul ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:list-ul`}
	>
		<span class="sr-only">Bullet List</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().toggleOrderedList().run()}
		aria-pressed={commands.ol ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:list-ol`}
	>
		<span class="sr-only">Numbered List</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().toggleTaskList().run()}
		aria-pressed={commands.taskList ? 'true' : undefined}
		class={`toggle color:${color} variant:${variant} size:${size} svg:todo`}
	>
		<span class="sr-only">Task List</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().splitListItem('taskItem').run()}
		disabled={!commands.splitListItem}
		class={`toggle color:${color} variant:${variant} size:${size} svg:add-todo`}
	>
		<span class="sr-only">Add todo</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().sinkListItem('taskItem').run()}
		disabled={!commands.sinkListItem}
		class={`toggle color:${color} variant:${variant} size:${size} svg:indent-right`}
	>
		<span class="sr-only">Increase indent</span>
	</button>
	<button
		type="button"
		onclick={() => editor.chain().focus().liftListItem('taskItem').run()}
		disabled={!commands.liftListItem}
		class={`toggle color:${color} variant:${variant} size:${size} svg:indent-left`}
	>
		<span class="sr-only">Decrease indent</span>
	</button>
</div>

<style>
	/* TODO: use svg icons instead */
	.line\:tiny {
		line-height: 0.442;
	}

	.font\:tiny {
		font-size: 0.28rem;
		line-height: 0;
	}
</style>
