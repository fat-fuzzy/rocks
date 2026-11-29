<script lang="ts">
	import type {UiColor, UiSize, UiVariant} from '@fat-fuzzy/ui'

	import {Editor} from '@tiptap/core'
	import {Popover} from '@fat-fuzzy/ui'

	import {defaultOverlayProps} from '#lib/editor/editor-settings.js'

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
</script>

<Popover
	id={`${id}-table-menu`}
	label="Table"
	{...defaultOverlayProps}
	coords="top-right"
>
	<div class="l:burrito:2xl freeze scroll:container contain:sm">
		<div class={`l:stack:${size} ravioli:3xs scroll:y maki:block size:xl`}>
			<div class="l:stack:xs">
				<p class="h4 font:xs maki:block size:2xs">Insert</p>
				<div class="l:flex button-group nowrap">
					<button
						type="button"
						onclick={() =>
							editor
								.chain()
								.focus()
								.insertTable({rows: 3, cols: 3, withHeaderRow: true})
								.run()}
						aria-pressed={commands.insertTable ? 'true' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Table
					</button>
					<button
						type="button"
						onclick={() => editor.chain().focus().addColumnBefore().run()}
						aria-pressed={commands.addColumnBefore ? 'true' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Col before
					</button>
					<button
						type="button"
						onclick={() => editor.chain().focus().addColumnAfter().run()}
						aria-pressed={commands.addColumnAfter ? 'true' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Col after
					</button>
					<button
						type="button"
						onclick={() => editor.chain().focus().addRowBefore().run()}
						aria-pressed={commands.addRowBefore ? 'true' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Row before
					</button>
					<button
						type="button"
						onclick={() => editor.chain().focus().addRowAfter().run()}
						aria-pressed={commands.addRowAfter ? 'true' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Row after
					</button>
					<button
						type="button"
						onclick={() => editor.chain().focus().fixTables().run()}
						aria-pressed={commands.fixTables ? 'false' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Fix tables
					</button>
				</div>
			</div>
			<div class="l:flex">
				<div class="l:stack:xs">
					<p class="h4 font:xs maki:block size:2xs">Delete</p>
					<div class="l:flex button-group nowrap justify:end">
						<button
							type="button"
							onclick={() => editor.chain().focus().deleteColumn().run()}
							aria-pressed={commands.deleteColumn ? 'true' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Column
						</button>
						<button
							type="button"
							onclick={() => editor.chain().focus().deleteRow().run()}
							aria-pressed={commands.deleteRow ? 'true' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Row
						</button>
						<button
							type="button"
							onclick={() => editor.chain().focus().deleteTable().run()}
							aria-pressed={commands.deleteTable ? 'true' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Table
						</button>
					</div>
				</div>
				<div class="l:stack:xs">
					<p class="h4 font:xs maki:block size:2xs">Borders</p>
					<div class="l:flex button-group nowrap justify:end">
						<button
							type="button"
							onclick={() =>
								editor
									.chain()
									.focus()
									.updateAttributes('table', {noBorder: true})
									.run()}
							aria-pressed={commands.updateAttributes ? 'true' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Remove
						</button>
						<button
							type="button"
							onclick={() =>
								editor
									.chain()
									.focus()
									.updateAttributes('table', {noBorder: false})
									.run()}
							aria-pressed={commands.updateAttributes ? 'false' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Restore
						</button>
					</div>
				</div>
			</div>
			<div class="l:stack:xs">
				<p class="h4 font:xs maki:block size:2xs">Cells</p>
				<div class="l:flex button-group nowrap">
					<button
						type="button"
						onclick={() => editor.chain().focus().mergeOrSplit().run()}
						aria-pressed={commands.mergeOrSplit ? 'false' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Merge / Split
					</button>
					<button
						type="button"
						onclick={() =>
							editor.chain().focus().setCellAttribute('colspan', 2).run()}
						aria-pressed={commands.setCellAttribute ? 'false' : undefined}
						class={`toggle color:${color} variant:${variant} size:${size}`}
					>
						Set Attr
					</button>
				</div>
			</div>
			<div class="l:flex">
				<div class="l:stack:xs">
					<p class="h4 font:xs maki:block size:2xs">Toggle Header</p>
					<div class="l:flex button-group nowrap justify:end">
						<button
							type="button"
							onclick={() => editor.chain().focus().toggleHeaderColumn().run()}
							aria-pressed={commands.toggleHeaderColumn ? 'false' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Column
						</button>
						<button
							type="button"
							onclick={() => editor.chain().focus().toggleHeaderRow().run()}
							aria-pressed={commands.toggleHeaderRow ? 'false' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Row
						</button>
						<button
							type="button"
							onclick={() => editor.chain().focus().toggleHeaderCell().run()}
							aria-pressed={commands.toggleHeaderCell ? 'false' : undefined}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Cell
						</button>
					</div>
				</div>
				<div class="l:stack:xs">
					<p class="h4 font:xs maki:block size:2xs">Navigate</p>
					<div class="l:flex button-group nowrap justify:end">
						<button
							type="button"
							onclick={() => editor.chain().focus().goToNextCell().run()}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Next cell
						</button>
						<button
							type="button"
							onclick={() => editor.chain().focus().goToPreviousCell().run()}
							class={`toggle color:${color} variant:${variant} size:${size}`}
						>
							Previous cell
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</Popover>
