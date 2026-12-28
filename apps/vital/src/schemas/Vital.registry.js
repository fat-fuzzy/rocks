// Primitive Base
import SchemaVersionSchema from './primitives/base/SchemaVersion.schema.js'
import DocLanguageSchema from './primitives/base/DocLanguage.schema.js'
import DateStringSchema from './primitives/base/DateString.schema.js'
import Ipv4Schema from './primitives/base/Ipv4.schema.js'
import SlugSchema from './primitives/base/Slug.schema.js'
import TextSchema from './primitives/base/Text.schema.js'
import PathSchema from './primitives/base/Path.schema.js'
import RankSchema from './primitives/base/Rank.schema.js'
import QuerySchema from './primitives/base/Query.schema.js'
import UuidSchema from './primitives/base/Uuid.schema.js'

// Primitive Enums
import ContentTypeSchema from './primitives/enums/ContentType.schema.js'
import EventTypeSchema from './primitives/enums/EventType.schema.js'
import FileExtSchema from './primitives/enums/FileExt.schema.js'
import HashAlgorithmSchema from './primitives/enums/HashAlgorithm.schema.js'
import EncodingSchema from './primitives/enums/Encoding.schema.js'
import PrincipalKindSchema from './primitives/enums/PrincipalKind.schema.js'
import ResourceKindSchema from './primitives/enums/ResourceKind.schema.js'
import RoleActionSchema from './primitives/enums/RoleAction.schema.js'
import SeedTypeSchema from './primitives/enums/SeedType.schema.js'

// Primitive Wrappers (for input validations)
import DateStringWrapperSchema from './primitives/wrappers/DateStringWrapper.schema.js'
import LanguageWrapperSchema from './primitives/wrappers/LanguageWrapper.schema.js'
import PathWrapperSchema from './primitives/wrappers/PathWrapper.schema.js'
import SlugWrapperSchema from './primitives/wrappers/SlugWrapper.schema.js'
import UuidWrapperSchema from './primitives/wrappers/UuidWrapper.schema.js'

// Primitive Objects
import NamespaceSchema from './primitives/Namespace.schema.js'
import TagSchema from './primitives/Tag.schema.js'
import TagGroupSchema from './primitives/TagGroup.schema.js'
import ProseSchema from './primitives/Prose.schema.js'
import DocMetaSchema from './primitives/DocMeta.schema.js'
import DocPathSchema from './primitives/DocPath.schema.js'

// Domain Document
import DocSchema from './domain/document/Doc.schema.js'
import SubsectionSchema from './domain/document/Subsection.schema.js'
import SectionSchema from './domain/document/Section.schema.js'
import BlockSchema from './domain/document/Block.schema.js'
import PresetSchema from './domain/document/Preset.schema.js'

// Domain Process
import TimelineSchema from './domain/process/Timeline.schema.js'
import InternalEventSchema from './domain/process/InternalEvent.schema.js'
import ExternalEventSchema from './domain/process/ExternalEvent.schema.js'

// Domain Seal
import FingerprintSchema from './domain/seal/Fingerprint.schema.js'
import SealSchema from './domain/seal/Seal.schema.js'

// Domain IAM
import PrincipalSchema from './domain/iam/Principal.schema.js'
import ResourceSchema from './domain/iam/Resource.schema.js'
import GrantSchema from './domain/iam/Grant.schema.js'
import GrantConditionSchema from './domain/iam/GrantCondition.schema.js'
import HumanSchema from './domain/iam/Human.schema.js'
import HumanPrincipalSchema from './domain/iam/HumanPrincipal.schema.js'
import RoleSchema from './domain/iam/Role.schema.js'
import SessionSchema from './domain/iam/Session.schema.js'

// Forms
import FormBlockSchema from './forms/FormBlock.schema.js'
import FormSectionSchema from './forms/FormSection.schema.js'
import FormPresetSchema from './forms/FormPreset.schema.js'
import FormTagSchema from './forms/FormTag.schema.js'
import FormLanguageSchema from './forms/FormLanguage.schema.js'
import FormFormatSchema from './forms/FormFormat.schema.js'

// Seed Frontmatter
import FrontmatterBaseSchema from './seed/FrontmatterBase.schema.js'
import FrontmatterStructureSchema from './seed/FrontmatterStructure.schema.js'

// Seed Data
import SeedBlockSchema from './seed/SeedBlock.schema.js'
import SeedMetaSchema from './seed/SeedMeta.schema.js'
import SeedSectionSchema from './seed/SeedSection.schema.js'
import SeedDocSchema from './seed/SeedDoc.schema.js'

/**
 * @param schema {import('json-schema-to-typescript').JSONSchema | { const: string }} */
function getVersion(schema) {
	return schema?.const ?? null
}

export const schemas = {
	primitives_base: {
		DocLanguage: {
			schema: DocLanguageSchema,
			version: getVersion(SchemaVersionSchema),
		},
		DateString: {
			schema: DateStringSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Ipv4: {
			schema: Ipv4Schema,
			version: getVersion(SchemaVersionSchema),
		},
		Path: {
			schema: PathSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Query: {
			schema: QuerySchema,
			version: getVersion(SchemaVersionSchema),
		},
		Rank: {
			schema: RankSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SchemaVersion: {
			schema: SchemaVersionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Slug: {
			schema: SlugSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Text: {
			schema: TextSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Uuid: {
			schema: UuidSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	primitives_enums: {
		ContentType: {
			schema: ContentTypeSchema,
			version: getVersion(SchemaVersionSchema),
		},
		EventType: {
			schema: EventTypeSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FileExt: {
			schema: FileExtSchema,
			version: getVersion(SchemaVersionSchema),
		},
		HashAlgorithm: {
			schema: HashAlgorithmSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Encoding: {
			schema: EncodingSchema,
			version: getVersion(SchemaVersionSchema),
		},
		PrincipalKind: {
			schema: PrincipalKindSchema,
			version: getVersion(SchemaVersionSchema),
		},
		ResourceKind: {
			schema: ResourceKindSchema,
			version: getVersion(SchemaVersionSchema),
		},
		RoleAction: {
			schema: RoleActionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SeedType: {
			schema: SeedTypeSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	primitives_values: {
		DateStringWrapper: {
			schema: DateStringWrapperSchema,
			version: getVersion(SchemaVersionSchema),
		},
		LanguageWrapper: {
			schema: LanguageWrapperSchema,
			version: getVersion(SchemaVersionSchema),
		},
		PathWrapper: {
			schema: PathWrapperSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SlugWrapper: {
			schema: SlugWrapperSchema,
			version: getVersion(SchemaVersionSchema),
		},
		UuidWrapper: {
			schema: UuidWrapperSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Namespace: {
			schema: NamespaceSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Prose: {
			schema: ProseSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Tag: {
			schema: TagSchema,
			version: getVersion(SchemaVersionSchema),
		},
		TagGroup: {
			schema: TagGroupSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	seed: {
		FrontmatterBase: {
			schema: FrontmatterBaseSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FrontmatterStructure: {
			schema: FrontmatterStructureSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SeedBlock: {
			schema: SeedBlockSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SeedMeta: {
			schema: SeedMetaSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SeedSection: {
			schema: SeedSectionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		SeedDoc: {
			schema: SeedDocSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	document: {
		Doc: {
			schema: DocSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Section: {
			schema: SectionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Subsection: {
			schema: SubsectionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Block: {
			schema: BlockSchema,
			version: getVersion(SchemaVersionSchema),
		},
		DocMeta: {
			schema: DocMetaSchema,
			version: getVersion(SchemaVersionSchema),
		},
		DocPath: {
			schema: DocPathSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Preset: {
			schema: PresetSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	seal: {
		Fingerprint: {
			schema: FingerprintSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Seal: {
			schema: SealSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	process: {
		Timeline: {
			schema: TimelineSchema,
			version: getVersion(SchemaVersionSchema),
		},
		InternalEvent: {
			schema: InternalEventSchema,
			version: getVersion(SchemaVersionSchema),
		},
		ExternalEvent: {
			schema: ExternalEventSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	iam: {
		Grant: {
			schema: GrantSchema,
			version: getVersion(SchemaVersionSchema),
		},
		GrantCondition: {
			schema: GrantConditionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Resource: {
			schema: ResourceSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Role: {
			schema: RoleSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Session: {
			schema: SessionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		// Group: {
		// 	schema: GroupSchema,
		// 	version: getVersion(GrantSchema),
		// },
		Principal: {
			schema: PrincipalSchema,
			version: getVersion(SchemaVersionSchema),
		},
		Human: {
			schema: HumanSchema,
			version: getVersion(SchemaVersionSchema),
		},
		HumanPrincipal: {
			schema: HumanPrincipalSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
	forms: {
		FormSection: {
			schema: FormSectionSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FormBlock: {
			schema: FormBlockSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FormPreset: {
			schema: FormPresetSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FormTag: {
			schema: FormTagSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FormLanguage: {
			schema: FormLanguageSchema,
			version: getVersion(SchemaVersionSchema),
		},
		FormFormat: {
			schema: FormFormatSchema,
			version: getVersion(SchemaVersionSchema),
		},
	},
}

export const allSchemas = Object.values(schemas).flatMap(Object.values)
