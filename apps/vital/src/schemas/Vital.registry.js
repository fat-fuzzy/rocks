import MetaSchema from './primitives/MetaSchema.schema.js'
import DateStringValueSchema from './primitives/values/DateStringValue.schema.js'
import LanguageValueSchema from './primitives/values/LanguageValue.schema.js'
import PathValueSchema from './primitives/values/PathValue.schema.js'
import SlugValueSchema from './primitives/values/SlugValue.schema.js'
import UuidValueSchema from './primitives/values/UuidValue.schema.js'

import FingerprintSchema from './primitives/Fingerprint.schema.js'
import NamespaceSchema from './primitives/Namespace.schema.js'
import TagSchema from './primitives/Tag.schema.js'
import TagGroupSchema from './primitives/TagGroup.schema.js'
import ProseSchema from './primitives/Prose.schema.js'
import DocMetaSchema from './primitives/DocMeta.schema.js'
import DocPathSchema from './primitives/DocPath.schema.js'

import DocSchema from './domain/document/Doc.schema.js'
import SubsectionSchema from './domain/document/Subsection.schema.js'
import SectionSchema from './domain/document/Section.schema.js'
import BlockSchema from './domain/document/Block.schema.js'
import PresetSchema from './domain/document/Preset.schema.js'

import TimelineSchema from './domain/process/Timeline.schema.js'
import InternalEventSchema from './domain/process/InternalEvent.schema.js'
import ExternalEventSchema from './domain/process/ExternalEvent.schema.js'

import SealedDocSchema from './domain/seal/SealedDoc.schema.js'
import SealedSectionSchema from './domain/seal/SealedSection.schema.js'
import SealedSubsectionSchema from './domain/seal/SealedSubsection.schema.js'
import SealedBlockSchema from './domain/seal/SealedBlock.schema.js'

import PrincipalSchema from './domain/iam/Principal.schema.js'
import ResourceSchema from './domain/iam/Resource.schema.js'
import GrantSchema from './domain/iam/Grant.schema.js'
import GrantConditionSchema from './domain/iam/GrantCondition.schema.js'
import HumanSchema from './domain/iam/Human.schema.js'
import RoleSchema from './domain/iam/Role.schema.js'
import SessionSchema from './domain/iam/Session.schema.js'

import FormBlockSchema from './forms/FormBlock.schema.js'
import FormSectionSchema from './forms/FormSection.schema.js'
import FormPresetSchema from './forms/FormPreset.schema.js'
import FormTagSchema from './forms/FormTag.schema.js'
import FormLanguageSchema from './forms/FormLanguage.schema.js'
import FormFormatSchema from './forms/FormFormat.schema.js'

import FrontmatterBaseSchema from './seed/FrontmatterBase.schema.js'
import FrontmatterStructureSchema from './seed/FrontmatterStructure.schema.js'

import SeedBlockSchema from './seed/SeedBlock.schema.js'
import SeedMetaSchema from './seed/SeedMeta.schema.js'
import SeedSectionSchema from './seed/SeedSection.schema.js'
import SeedDocSchema from './seed/SeedDoc.schema.js'

/**
 * @param schema {import('json-schema-to-typescript').JSONSchema | { properties: {schema_version: { const: string }}}} */
function getVersion(schema) {
	return schema?.properties?.schema_version?.const ?? null
}

export const schemas = {
	primitives: {
		MetaSchema: {
			schema: MetaSchema,
			version: getVersion(MetaSchema),
			isRoot: true,
		},
		DateStringValue: {
			schema: DateStringValueSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		LanguageValue: {
			schema: LanguageValueSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		PathValue: {
			schema: PathValueSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		SlugValue: {
			schema: SlugValueSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		UuidValue: {
			schema: UuidValueSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		Namespace: {
			schema: NamespaceSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		Prose: {
			schema: ProseSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		Tag: {
			schema: TagSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		TagGroup: {
			schema: TagGroupSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
		Fingerprint: {
			schema: FingerprintSchema,
			version: getVersion(MetaSchema),
			isRoot: false,
		},
	},
	seed: {
		FrontmatterBase: {
			schema: FrontmatterBaseSchema,
			version: getVersion(FrontmatterBaseSchema),
			isRoot: true,
		},
		FrontmatterStructure: {
			schema: FrontmatterStructureSchema,
			version: getVersion(FrontmatterStructureSchema),
			isRoot: true,
		},
		SeedBlock: {
			schema: SeedBlockSchema,
			version: getVersion(SeedDocSchema),
			isRoot: false,
		},
		SeedMeta: {
			schema: SeedMetaSchema,
			version: getVersion(SeedDocSchema),
			isRoot: false,
		},
		SeedSection: {
			schema: SeedSectionSchema,
			version: getVersion(SeedDocSchema),
			isRoot: false,
		},
		SeedDoc: {
			schema: SeedDocSchema,
			version: getVersion(SeedDocSchema),
			isRoot: true,
		},
	},
	document: {
		Doc: {
			schema: DocSchema,
			version: getVersion(DocSchema),
			isRoot: true,
		},
		Section: {
			schema: SectionSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Subsection: {
			schema: SubsectionSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Block: {
			schema: BlockSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		DocMeta: {
			schema: DocMetaSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		DocPath: {
			schema: DocPathSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Preset: {
			schema: PresetSchema,
			version: getVersion(PresetSchema),
			isRoot: true,
		},
	},
	seal: {
		SealedDoc: {
			schema: SealedDocSchema,
			version: getVersion(SealedDocSchema),
			isRoot: true,
		},
		SealedSection: {
			schema: SealedSectionSchema,
			version: getVersion(SealedSectionSchema),
			isRoot: false,
		},
		SealedSubsection: {
			schema: SealedSubsectionSchema,
			version: getVersion(SealedSubsectionSchema),
			isRoot: false,
		},
		SealedBlock: {
			schema: SealedBlockSchema,
			version: getVersion(SealedBlockSchema),
			isRoot: false,
		},
	},
	process: {
		Timeline: {
			schema: TimelineSchema,
			version: getVersion(TimelineSchema),
			isRoot: true,
		},
		InternalEvent: {
			schema: InternalEventSchema,
			version: getVersion(InternalEventSchema),
			isRoot: false,
		},
		ExternalEvent: {
			schema: ExternalEventSchema,
			version: getVersion(ExternalEventSchema),
			isRoot: false,
		},
	},
	iam: {
		Grant: {
			schema: GrantSchema,
			version: getVersion(GrantSchema),
			isRoot: true,
		},
		GrantCondition: {
			schema: GrantConditionSchema,
			version: getVersion(GrantSchema),
			isRoot: false,
		},
		Resource: {
			schema: ResourceSchema,
			version: getVersion(GrantSchema),
			isRoot: false,
		},
		Role: {
			schema: RoleSchema,
			version: getVersion(GrantSchema),
			isRoot: false,
		},
		Session: {
			schema: SessionSchema,
			version: getVersion(GrantSchema),
			isRoot: true,
		},
		// Group: {
		// 	schema: GroupSchema,
		// 	version: getVersion(GrantSchema),
		// 	isRoot: false,
		// },
		Principal: {
			schema: PrincipalSchema,
			version: getVersion(PrincipalSchema),
			isRoot: true,
		},
		Human: {
			schema: HumanSchema,
			version: getVersion(PrincipalSchema),
			isRoot: false,
		},
	},
	forms: {
		FormSection: {
			schema: FormSectionSchema,
			version: getVersion(FormSectionSchema),
			isRoot: true,
		},
		FormBlock: {
			schema: FormBlockSchema,
			version: getVersion(FormBlockSchema),
			isRoot: true,
		},
		FormPreset: {
			schema: FormPresetSchema,
			version: getVersion(FormPresetSchema),
			isRoot: true,
		},
		FormTag: {
			schema: FormTagSchema,
			version: getVersion(FormTagSchema),
			isRoot: true,
		},
		FormLanguage: {
			schema: FormLanguageSchema,
			version: getVersion(FormLanguageSchema),
			isRoot: true,
		},
		FormFormat: {
			schema: FormFormatSchema,
			version: getVersion(FormFormatSchema),
			isRoot: true,
		},
	},
}

export const allSchemas = Object.values(schemas).flatMap(Object.values)
