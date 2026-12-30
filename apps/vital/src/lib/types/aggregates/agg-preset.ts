import type {
	Uuid,
	DocMeta,
	DocPath,
	Preset,
	NamespaceId,
	PresetIndex,
	PresetStore,
	VitalError,
} from '#types'

export interface IAggregatePresets {
	readonly root: NamespaceId
	readonly seeded: {date_seed?: string; source?: string}
	readonly loading: boolean
	readonly error: VitalError | undefined
	readonly presets: PresetStore
	readonly presetIndex: PresetIndex

	init(): Promise<void>
	reset(): void

	hasPresets(): boolean
	getPreset(name: string): Preset | void

	savePreset(options: {
		path: DocPath
		meta: DocMeta
		preset: {id?: Uuid; name: string; query: string}
	}): Promise<void>

	deletePreset(options: {path: DocPath; meta: DocMeta}): Promise<void>

	getAllPresets(): Promise<void>

	loadPresets(): Record<string, Preset>

	togglePresetLock(options: {
		path: DocPath
		meta: DocMeta
		preset: {id?: Uuid; name: string; query: string}
	}): Promise<void>
}
