import DateStringValueSchema from './primitives/values/DateStringValue.schema.js'
import LanguageValueSchema from './primitives/values/LanguageValue.schema.js'
import PathValueSchema from './primitives/values/PathValue.schema.js'
import SlugValueSchema from './primitives/values/SlugValue.schema.js'
import UuidValueSchema from './primitives/values/UuidValue.schema.js'

import ExternalEventSchema from './primitives/ExternalEvent.schema.js'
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

import CandidatureSchema from './domain/process/Candidature.schema.js'
import OfferSchema from './domain/process/Offer.schema.js'
import SealSchema from './domain/process/Seal.schema.js'

import HumanSchema from './iam/Human.schema.js'
import RoleSchema from './iam/Role.schema.js'
import GroupSchema from './iam/Group.schema.js'
import SessionSchema from './iam/Session.schema.js'

import FormBlockSchema from './forms/FormBlock.schema.js'
import FormSectionSchema from './forms/FormSection.schema.js'
import FormPresetSchema from './forms/FormPreset.schema.js'
import FormTagSchema from './forms/FormTag.schema.js'
import FormLanguageSchema from './forms/FormLanguage.schema.js'
import FormFormatSchema from './forms/FormFormat.schema.js'

import FrontmatterBaseSchema from './seed/FrontmatterBase.schema.js'
import FrontmatterStructureSchema from './seed/FrontmatterStructure.schema.js'
import SeedBlockSchema from './seed/SeedBlock.schema.js'
import SeedSectionSchema from './seed/SeedSection.schema.js'
import SeedDocSchema from './seed/SeedDoc.schema.js'

/**
 * @param schema {import('json-schema-to-typescript').JSONSchema | { properties: {schema_version: { const: string }}}} */
function getVersion(schema) {
	return schema?.properties?.schema_version?.const ?? null
}

export const schemas = {
	primitives: {
		DateStringValue: {
			schema: DateStringValueSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		LanguageValue: {
			schema: LanguageValueSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		PathValue: {
			schema: PathValueSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		SlugValue: {
			schema: SlugValueSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		UuidValue: {
			schema: UuidValueSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Namespace: {
			schema: NamespaceSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Prose: {
			schema: ProseSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Tag: {
			schema: TagSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		TagGroup: {
			schema: TagGroupSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		ExternalEvent: {
			schema: ExternalEventSchema,
			version: getVersion(DocSchema),
			isRoot: false,
		},
		Fingerprint: {
			schema: FingerprintSchema,
			version: getVersion(DocSchema),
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
	domain: {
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
		Offer: {
			schema: OfferSchema,
			version: getVersion(OfferSchema),
			isRoot: true,
		},
		Seal: {
			schema: SealSchema,
			version: getVersion(SealSchema),
			isRoot: true,
		},
		Candidature: {
			schema: CandidatureSchema,
			version: getVersion(CandidatureSchema),
			isRoot: true,
		},
	},
	identity: {
		Human: {
			schema: HumanSchema,
			version: getVersion(SessionSchema),
			isRoot: true,
		},
		Role: {
			schema: RoleSchema,
			version: getVersion(SessionSchema),
			isRoot: false,
		},
		Group: {
			schema: GroupSchema,
			version: getVersion(SessionSchema),
			isRoot: false,
		},
		Session: {
			schema: SessionSchema,
			version: getVersion(SessionSchema),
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
