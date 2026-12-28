import MetaSchema from './primitives/MetaSchema.schema.js'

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
import DocContentTypeSchema from './primitives/enums/DocContentType.schema.js'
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
import SealedDocSchema from './domain/seal/SealedDoc.schema.js'
import SealedSectionSchema from './domain/seal/SealedSection.schema.js'
import SealedSubsectionSchema from './domain/seal/SealedSubsection.schema.js'
import SealedBlockSchema from './domain/seal/SealedBlock.schema.js'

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
 * @param schema {import('json-schema-to-typescript').JSONSchema | { properties: {schema_version: { const: string }}}} */
function getVersion(schema) {
	return schema?.properties?.schema_version?.const ?? null
}

export const schemas = {
	primitives_base: {
		MetaSchema: {
			schema: MetaSchema,
			version: getVersion(MetaSchema),
		},
		DocLanguage: {
			schema: DocLanguageSchema,
			version: getVersion(MetaSchema),
		},
		DateString: {
			schema: DateStringSchema,
			version: getVersion(MetaSchema),
		},
		Ipv4: {
			schema: Ipv4Schema,
			version: getVersion(MetaSchema),
		},
		Path: {
			schema: PathSchema,
			version: getVersion(MetaSchema),
		},
		Query: {
			schema: QuerySchema,
			version: getVersion(MetaSchema),
		},
		Rank: {
			schema: RankSchema,
			version: getVersion(MetaSchema),
		},
		SchemaVersion: {
			schema: SchemaVersionSchema,
			version: getVersion(MetaSchema),
		},
		Slug: {
			schema: SlugSchema,
			version: getVersion(MetaSchema),
		},
		Text: {
			schema: TextSchema,
			version: getVersion(MetaSchema),
		},
		Uuid: {
			schema: UuidSchema,
			version: getVersion(MetaSchema),
		},
	},
	primitives_enums: {
		DocContentType: {
			schema: DocContentTypeSchema,
			version: getVersion(MetaSchema),
		},
		EventType: {
			schema: EventTypeSchema,
			version: getVersion(MetaSchema),
		},
		FileExt: {
			schema: FileExtSchema,
			version: getVersion(MetaSchema),
		},
		HashAlgorithm: {
			schema: HashAlgorithmSchema,
			version: getVersion(MetaSchema),
		},
		Encoding: {
			schema: EncodingSchema,
			version: getVersion(MetaSchema),
		},
		PrincipalKind: {
			schema: PrincipalKindSchema,
			version: getVersion(MetaSchema),
		},
		ResourceKind: {
			schema: ResourceKindSchema,
			version: getVersion(MetaSchema),
		},
		RoleAction: {
			schema: RoleActionSchema,
			version: getVersion(MetaSchema),
		},
		SeedType: {
			schema: SeedTypeSchema,
			version: getVersion(MetaSchema),
		},
	},
	primitives_values: {
		DateStringWrapper: {
			schema: DateStringWrapperSchema,
			version: getVersion(MetaSchema),
		},
		LanguageWrapper: {
			schema: LanguageWrapperSchema,
			version: getVersion(MetaSchema),
		},
		PathWrapper: {
			schema: PathWrapperSchema,
			version: getVersion(MetaSchema),
		},
		SlugWrapper: {
			schema: SlugWrapperSchema,
			version: getVersion(MetaSchema),
		},
		UuidWrapper: {
			schema: UuidWrapperSchema,
			version: getVersion(MetaSchema),
		},
		Namespace: {
			schema: NamespaceSchema,
			version: getVersion(MetaSchema),
		},
		Prose: {
			schema: ProseSchema,
			version: getVersion(MetaSchema),
		},
		Tag: {
			schema: TagSchema,
			version: getVersion(MetaSchema),
		},
		TagGroup: {
			schema: TagGroupSchema,
			version: getVersion(MetaSchema),
		},
		Fingerprint: {
			schema: FingerprintSchema,
			version: getVersion(MetaSchema),
		},
	},
	seed: {
		FrontmatterBase: {
			schema: FrontmatterBaseSchema,
			version: getVersion(FrontmatterBaseSchema),
		},
		FrontmatterStructure: {
			schema: FrontmatterStructureSchema,
			version: getVersion(FrontmatterStructureSchema),
		},
		SeedBlock: {
			schema: SeedBlockSchema,
			version: getVersion(SeedDocSchema),
		},
		SeedMeta: {
			schema: SeedMetaSchema,
			version: getVersion(SeedDocSchema),
		},
		SeedSection: {
			schema: SeedSectionSchema,
			version: getVersion(SeedDocSchema),
		},
		SeedDoc: {
			schema: SeedDocSchema,
			version: getVersion(SeedDocSchema),
		},
	},
	document: {
		Doc: {
			schema: DocSchema,
			version: getVersion(DocSchema),
		},
		Section: {
			schema: SectionSchema,
			version: getVersion(DocSchema),
		},
		Subsection: {
			schema: SubsectionSchema,
			version: getVersion(DocSchema),
		},
		Block: {
			schema: BlockSchema,
			version: getVersion(DocSchema),
		},
		DocMeta: {
			schema: DocMetaSchema,
			version: getVersion(DocSchema),
		},
		DocPath: {
			schema: DocPathSchema,
			version: getVersion(DocSchema),
		},
		Preset: {
			schema: PresetSchema,
			version: getVersion(PresetSchema),
		},
	},
	seal: {
		Seal: {
			schema: SealSchema,
			version: getVersion(SealSchema),
		},
		SealedDoc: {
			schema: SealedDocSchema,
			version: getVersion(SealedDocSchema),
		},
		SealedSection: {
			schema: SealedSectionSchema,
			version: getVersion(SealedSectionSchema),
		},
		SealedSubsection: {
			schema: SealedSubsectionSchema,
			version: getVersion(SealedSubsectionSchema),
		},
		SealedBlock: {
			schema: SealedBlockSchema,
			version: getVersion(SealedBlockSchema),
		},
	},
	process: {
		Timeline: {
			schema: TimelineSchema,
			version: getVersion(TimelineSchema),
		},
		InternalEvent: {
			schema: InternalEventSchema,
			version: getVersion(InternalEventSchema),
		},
		ExternalEvent: {
			schema: ExternalEventSchema,
			version: getVersion(ExternalEventSchema),
		},
	},
	iam: {
		Grant: {
			schema: GrantSchema,
			version: getVersion(GrantSchema),
		},
		GrantCondition: {
			schema: GrantConditionSchema,
			version: getVersion(GrantSchema),
		},
		Resource: {
			schema: ResourceSchema,
			version: getVersion(GrantSchema),
		},
		Role: {
			schema: RoleSchema,
			version: getVersion(GrantSchema),
		},
		Session: {
			schema: SessionSchema,
			version: getVersion(GrantSchema),
		},
		// Group: {
		// 	schema: GroupSchema,
		// 	version: getVersion(GrantSchema),
		// },
		Principal: {
			schema: PrincipalSchema,
			version: getVersion(PrincipalSchema),
		},
		Human: {
			schema: HumanSchema,
			version: getVersion(PrincipalSchema),
		},
		HumanPrincipal: {
			schema: HumanPrincipalSchema,
			version: getVersion(PrincipalSchema),
		},
	},
	forms: {
		FormSection: {
			schema: FormSectionSchema,
			version: getVersion(FormSectionSchema),
		},
		FormBlock: {
			schema: FormBlockSchema,
			version: getVersion(FormBlockSchema),
		},
		FormPreset: {
			schema: FormPresetSchema,
			version: getVersion(FormPresetSchema),
		},
		FormTag: {
			schema: FormTagSchema,
			version: getVersion(FormTagSchema),
		},
		FormLanguage: {
			schema: FormLanguageSchema,
			version: getVersion(FormLanguageSchema),
		},
		FormFormat: {
			schema: FormFormatSchema,
			version: getVersion(FormFormatSchema),
		},
	},
}

export const allSchemas = Object.values(schemas).flatMap(Object.values)
