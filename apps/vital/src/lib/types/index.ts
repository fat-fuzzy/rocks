export * from '#lib/types/actions.js'
export * from '#lib/types/intl.js'
export * from '#lib/types/ui.js'
export * from '#lib/types/messages.js'
export * from '#lib/types/database.js'
export * from '#lib/types/migrations.js'
export * from '#lib/types/raw.js'
export * from '#lib/types/errors.js'

// Storage
export * from '#lib/types/storage/fs-base.js'
export * from '#lib/types/storage/fs-storage.js'
export * from '#lib/types/storage/fs-markdowns.js'

// Service Interfaces
export * from '#lib/types/aggregates/agg-docs.js'
export * from '#lib/types/aggregates/agg-preset.js'
export * from '#lib/types/aggregates/agg-meta.js'
export * from '#lib/types/aggregates/agg-data-lifecycle.js'

// Use case coordinators
export * from '#lib/types/application/coord-compare.js'
export * from '#lib/types/application/coord-docs.js'
export * from '#lib/types/application/coord-metadata.js'
export * from '#lib/types/application/coord-exports.js'
export * from '#lib/types/application/coord-imports.js'
export * from '#lib/types/application/coord-presets.js'

// =================================
// ===== Generated from Schema =====
// =================================

// Document
export * from '#lib/generated/types/Doc.js'
export * from '#lib/generated/types/Preset.js'

// IAM
export * from '#lib/generated/types/Grant.js'
export * from '#lib/generated/types/Principal.js'
export * from '#lib/generated/types/Session.js'

// Process
export * from '#lib/generated/types/Timeline.js'

// Seal
export * from '#lib/generated/types/SealedDoc.js'

// Forms
export * from '#lib/generated/types/FormBlock.js'
export * from '#lib/generated/types/FormFormat.js'
export * from '#lib/generated/types/FormLanguage.js'
export * from '#lib/generated/types/FormPreset.js'
export * from '#lib/generated/types/FormSection.js'
export * from '#lib/generated/types/FormTag.js'

// Seed
export * from '#lib/generated/types/SeedDoc.js'
export * from '#lib/generated/types/FrontmatterBase.js'
export * from '#lib/generated/types/FrontmatterStructure.js'

// Routing constants & types
export * from '#lib/generated/types/Namespaces.js'

/*************************************************
 ******* OVERRIDE duplicate generated types ******
 ********* ( src: always domain/identity ) *******/

export type {Query} from '#lib/types/messages.js'
export type {Title} from '#lib/generated/types/FormSection.js'

export type {
	Uuid,
	DocContentType,
	DocPath,
	DocMeta,
	FileExt,
	Prose,
} from '#lib/generated/types/Doc.js'

export type {
	HashAlgorithm,
	Fingerprint,
	SealedDoc,
	SealedBlock,
	SealedSection,
	SealedSubsection,
} from '#lib/generated/types/SealedDoc.js'

export type {PrincipalId, DateString} from '#lib/generated/types/Grant.js'

export type {Slug, DocLanguage, SeedType} from '#lib/generated/types/SeedDoc.js'

export type {Rank} from '#lib/generated/types/FormSection.js'
