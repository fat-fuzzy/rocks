<script lang="ts">
	import type {Snippet} from 'svelte'
	import type {JSONContent} from '@tiptap/core'
	import type {
		OverlayProps,
		UiColor,
		UiCoords,
		UiSize,
		UiVariant,
	} from '@fat-fuzzy/ui'

	import '#lib/styles/css/editor.css'
	import DOMPurify from 'dompurify'
	import {browser} from '$app/env'
	import {onMount, onDestroy} from 'svelte'
	import {Editor} from '@tiptap/core'
	import settings from '#lib/editor/editor-settings.js'
	import MenuMain from '#lib/editor/EditorMenuMain.svelte'
	import MenuBubble from '#lib/editor/EditorMenuBubble.svelte'

	let {
		content,
		id = 'editor',
		type = 'html',
		menus,
		preset = 'basic',
		color = 'primary',
		variant = 'outline',
		height = 'sm', // Editor total width
		width = 'xl', // Editor height with scroll overflow
		onupdate,
		onblur,
		init,
		onExport, // Custom event
	}: {
		content: {html: string; json: JSONContent}
		id?: string
		type?: string
		menus?: {
			options: OverlayProps & {popover?: boolean; coords?: UiCoords}
			menu: Snippet
		}[]
		preset?: string
		color?: UiColor
		variant?: UiVariant
		height?: UiSize
		width?: UiSize
		onupdate?: (content: {json: JSONContent; html: string}) => void
		onblur?: (content: {json: JSONContent; html: string}) => void
		init?: (content: {json: JSONContent; html: string}) => void
		onExport?: (content: {json: JSONContent; html: string}) => void
	} = $props()

	let element: Element

	// TODO: watch this: https://developer.mozilla.org/en-US/docs/Web/API/Element/setHTML
	let purify: typeof DOMPurify
	let escaped = $state('')
	let jsonContent: JSONContent = $state({})
	let snapshot = $derived({
		html: escaped,
		json: jsonContent,
	})

	// @ts-expect-error editor is not defined at this point but will be on mount
	let editor: Editor = $state()
	let heighClass = $derived(height ? `h:${height}` : '')
	let commands = $state({
		// Typography
		bold: false,
		semibold: false,
		italic: false,
		strike: false,
		h1: false,
		h2: false,
		h3: false,
		h4: false,
		h5: false,
		p: false,

		// Lists
		ol: false,
		ul: false,
		taskList: false,
		taskItem: false,
		splitListItem: false,
		sinkListItem: false,
		liftListItem: false,

		// Flow control
		marks: false,
		nodes: false,
		undo: false,
		redo: false,

		// Tables
		insertTable: false,
		addColumnBefore: false,
		addColumnAfter: false,
		deleteColumn: false,
		addRowBefore: false,
		addRowAfter: false,
		deleteRow: false,
		deleteTable: false,
		updateAttributes: false,
		mergeCells: false,
		splitCell: false,
		toggleHeaderColumn: false,
		toggleHeaderRow: false,
		toggleHeaderCell: false,
		mergeOrSplit: false,
		setCellAttribute: false,
		fixTables: false,

		// Extras
		hr: false,
		hb: false,
		link: false,
		isLink: false,
	})

	function setActiveElement() {
		// Typography
		commands.bold = editor.isActive('customBold')
		commands.semibold = editor.isActive('semibold')
		commands.italic = editor.isActive('italic')
		commands.strike = editor.isActive('strike')
		commands.h1 = editor.isActive('heading', {level: 1})
		commands.h2 = editor.isActive('heading', {level: 2})
		commands.h3 = editor.isActive('heading', {level: 3})
		commands.h4 = editor.isActive('heading', {level: 4})
		commands.h5 = editor.isActive('heading', {level: 5})
		commands.p = editor.isActive('paragraph')

		// Lists
		commands.ol = editor.isActive('orderedList')
		commands.ul = editor.isActive('bulletList')
		commands.taskList = editor.isActive('taskList')
		commands.taskItem = editor.isActive('taskItem')
		commands.splitListItem = editor.can().splitListItem('taskItem')
		commands.sinkListItem = editor.can().sinkListItem('taskItem')
		commands.liftListItem = editor.can().liftListItem('taskItem')

		// Flow control
		commands.marks = editor.isActive('marks')
		commands.nodes = editor.isActive('nodes')

		// Tables
		commands.insertTable = editor.isActive('insertTable')
		commands.addColumnBefore = editor.isActive('addColumnBefore')
		commands.addColumnAfter = editor.isActive('addColumnAfter')
		commands.deleteColumn = editor.isActive('deleteColumn')
		commands.addRowBefore = editor.isActive('addRowBefore')
		commands.addRowAfter = editor.isActive('addRowAfter')
		commands.deleteRow = editor.isActive('deleteRow')
		commands.deleteTable = editor.isActive('deleteTable')
		commands.updateAttributes = editor.isActive('updateAttributes')
		commands.mergeCells = editor.isActive('mergeCells')
		commands.splitCell = editor.isActive('splitCell')
		commands.toggleHeaderColumn = editor.isActive('toggleHeaderColumn')
		commands.toggleHeaderRow = editor.isActive('toggleHeaderRow')
		commands.toggleHeaderCell = editor.isActive('toggleHeaderCell')
		commands.mergeOrSplit = editor.isActive('mergeOrSplit')
		commands.setCellAttribute = editor.isActive('setCellAttribute')
		commands.fixTables = editor.isActive('fixTables')

		// Extras
		commands.link = editor.isActive('link')
		commands.isLink = editor.isActive('isLink')
		commands.hr = editor.isActive('horizontalRule')
		commands.hb = editor.isActive('hardBreak')
	}

	function setDisabledElement() {
		commands.undo = editor.can().chain().focus().undo().run()
		commands.redo = editor.can().chain().focus().redo().run()
		commands.isLink = editor.can().chain().focus().unsetLink().run()
	}

	export function getContent() {
		if (editor) {
			updateContent(editor)
		}

		return snapshot
	}

	function updateContent(editor: Editor) {
		escaped = purify.sanitize(editor.getHTML())
		jsonContent = editor.getJSON()

		return snapshot
	}

	function handleUpdate({editor}: {editor: Editor}) {
		if (onupdate) {
			onupdate(updateContent(editor))
		}
	}

	function handleBlur({editor}: {editor: Editor}) {
		if (onblur) {
			onblur(updateContent(editor))
		}
	}

	function onInit({editor}: {editor: Editor}) {
		if (init) {
			init(updateContent(editor))
		}
	}

	function handleExport() {
		if (onExport) {
			onExport(updateContent(editor))
		}
	}

	onMount(() => {
		if (browser) {
			purify = DOMPurify(window)
			escaped = purify.sanitize(content.html)
		}

		editor = new Editor({
			element: element,
			extensions: settings.getExtensions(),
			content: type === 'html' ? escaped : content.json,
			onTransaction: () => {
				// force re-render so `editor.isActive` works as expected
				setActiveElement()
				setDisabledElement()
			},
			onUpdate: handleUpdate,
			onBlur: handleBlur,
		})

		onInit({editor})
	})

	onDestroy(() => {
		if (editor) {
			editor.destroy()
		}
	})
</script>

<ff-prose
	id={id ?? `${id}-${preset}`}
	class={`l:text:${width}`}
	data-type={type}
>
	{#if editor}
		<MenuMain
			id={preset ? `menu-${id}-${preset}` : `menu-${id}`}
			skipTo={`#content-${id}`}
			{editor}
			{commands}
			{color}
			{variant}
			{preset}
			{menus}
			onExport={onExport ? handleExport : undefined}
		/>
		<MenuBubble
			id={preset ? `bubble-${id}-${preset}` : `bubble-${id}`}
			{editor}
			{commands}
			{color}
		/>
	{/if}
	<div class={`prose-editor ${heighClass} variant:bare dotted`}>
		<div
			id={`content-${id}`}
			class="content scroll:container"
			bind:this={element}
		></div>
	</div>
</ff-prose>
