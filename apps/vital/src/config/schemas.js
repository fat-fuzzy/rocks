import {SCHEMA_ROOT} from './setup.js'

// key = schema name prefix, value = { file, exportName, $id, mode }

const SCHEMAS_PRIMITIVES_BASE = {
	MetaSchema: {
		file: 'MetaSchema.schema.json',
		exportName: 'MetaSchemaValidationFunction',
		$id: `${SCHEMA_ROOT}/MetaSchema`,
	},
	DateString: {
		file: 'DateString.schema.json',
		exportName: 'DateStringValidationFunction',
		$id: `${SCHEMA_ROOT}/DateString`,
	},
	DocLanguage: {
		file: 'DocLanguage.schema.json',
		exportName: 'DocLanguageValidationFunction',
		$id: `${SCHEMA_ROOT}/DocLanguage`,
	},
	Ipv4: {
		file: 'Ipv4.schema.json',
		exportName: 'Ipv4ValidationFunction',
		$id: `${SCHEMA_ROOT}/Ipv4`,
	},
	Path: {
		file: 'Path.schema.json',
		exportName: 'PathValidationFunction',
		$id: `${SCHEMA_ROOT}/Path`,
	},
	Query: {
		file: 'Query.schema.json',
		exportName: 'QueryValidationFunction',
		$id: `${SCHEMA_ROOT}/Query`,
	},
	Rank: {
		file: 'Rank.schema.json',
		exportName: 'RankValidationFunction',
		$id: `${SCHEMA_ROOT}/Rank`,
	},
	SchemaVersion: {
		file: 'SchemaVersion.schema.json',
		exportName: 'SchemaVersionValidationFunction',
		$id: `${SCHEMA_ROOT}/SchemaVersion`,
	},
	Slug: {
		file: 'Slug.schema.json',
		exportName: 'SlugValidationFunction',
		$id: `${SCHEMA_ROOT}/Slug`,
	},
	Text: {
		file: 'Text.schema.json',
		exportName: 'TextValidationFunction',
		$id: `${SCHEMA_ROOT}/Text`,
	},
	Uuid: {
		file: 'Uuid.schema.json',
		exportName: 'UuidValidationFunction',
		$id: `${SCHEMA_ROOT}/Uuid`,
	},
}

const SCHEMAS_PRIMITIVES_ENUMS = {
	DocContentType: {
		file: 'DocContentType.schema.json',
		exportName: 'DocContentTypeValidationFunction',
		$id: `${SCHEMA_ROOT}/DocContentType`,
	},
	EventType: {
		file: 'EventType.schema.json',
		exportName: 'EventTypeValidationFunction',
		$id: `${SCHEMA_ROOT}/EventType`,
	},
	FileExt: {
		file: 'FileExt.schema.json',
		exportName: 'FileExtValidationFunction',
		$id: `${SCHEMA_ROOT}/FileExt`,
	},
	Encoding: {
		file: 'Encoding.schema.json',
		exportName: 'EncodingValidationFunction',
		$id: `${SCHEMA_ROOT}/Encoding`,
	},
	HashAlgorithm: {
		file: 'HashAlgorithm.schema.json',
		exportName: 'HashAlgorithmValidationFunction',
		$id: `${SCHEMA_ROOT}/HashAlgorithm`,
	},
	PrincipalKind: {
		file: 'PrincipalKind.schema.json',
		exportName: 'PrincipalKindValidationFunction',
		$id: `${SCHEMA_ROOT}/PrincipalKind`,
	},
	ResourceKind: {
		file: 'ResourceKind.schema.json',
		exportName: 'ResourceKindValidationFunction',
		$id: `${SCHEMA_ROOT}/ResourceKind`,
	},
	RoleAction: {
		file: 'RoleAction.schema.json',
		exportName: 'RoleActionValidationFunction',
		$id: `${SCHEMA_ROOT}/RoleAction`,
	},
	SeedType: {
		file: 'SeedType.schema.json',
		exportName: 'SeedTypeValidationFunction',
		$id: `${SCHEMA_ROOT}/SeedType`,
	},
}

const SCHEMAS_PRIMITIVES_WRAPPERS = {
	DateStringWrapper: {
		file: 'DateStringWrapper.schema.json',
		exportName: 'DateStringWrapperValidationFunction',
		$id: `${SCHEMA_ROOT}/DateStringWrapper`,
	},
	LanguageWrapper: {
		file: 'LanguageWrapper.schema.json',
		exportName: 'LanguageWrapperValidationFunction',
		$id: `${SCHEMA_ROOT}/LanguageWrapper`,
	},
	PathWrapper: {
		file: 'PathWrapper.schema.json',
		exportName: 'PathWrapperValidationFunction',
		$id: `${SCHEMA_ROOT}/PathWrapper`,
	},
	SlugWrapper: {
		file: 'SlugWrapper.schema.json',
		exportName: 'SlugWrapperValidationFunction',
		$id: `${SCHEMA_ROOT}/SlugWrapper`,
	},
	UuidWrapper: {
		file: 'UuidWrapper.schema.json',
		exportName: 'UuidWrapperValidationFunction',
		$id: `${SCHEMA_ROOT}/UuidWrapper`,
	},
	// Namespace: {
	// 	file: 'Namespace.schema.json',
	// 	exportName: 'NamespaceValidationFunction',
	// 	$id: `${SCHEMA_ROOT}/Namespace`, // Comes from @fat-fuzzy validation as-is
	// },
	Prose: {
		file: 'Prose.schema.json',
		exportName: 'ProseValidationFunction',
		$id: `${SCHEMA_ROOT}/Prose`,
	},
	Tag: {
		file: 'Tag.schema.json',
		exportName: 'TagValidationFunction',
		$id: `${SCHEMA_ROOT}/Tag`,
	},
	TagGroup: {
		file: 'TagGroup.schema.json',
		exportName: 'TagGroupValidationFunction',
		$id: `${SCHEMA_ROOT}/TagGroup`,
	},
}

const SCHEMAS_DOCUMENT = {
	DocMeta: {
		file: 'DocMeta.schema.json',
		exportName: 'DocMetaValidationFunction',
		$id: `${SCHEMA_ROOT}/DocMeta`,
	},
	DocPath: {
		file: 'DocPath.schema.json',
		exportName: 'DocPathValidationFunction',
		$id: `${SCHEMA_ROOT}/DocPath`,
	},
	Block: {
		file: 'Block.schema.json',
		exportName: 'BlockValidationFunction',
		$id: `${SCHEMA_ROOT}/Block`,
	},
	Subsection: {
		file: 'Subsection.schema.json',
		exportName: 'SubsectionValidationFunction',
		$id: `${SCHEMA_ROOT}/Subsection`,
	},
	Section: {
		file: 'Section.schema.json',
		exportName: 'SectionValidationFunction',
		$id: `${SCHEMA_ROOT}/Section`,
	},
	Doc: {
		file: 'Doc.schema.json',
		exportName: 'DocValidationFunction',
		$id: `${SCHEMA_ROOT}/Doc`,
	},
	Preset: {
		file: 'Preset.schema.json',
		exportName: 'PresetValidationFunction',
		$id: `${SCHEMA_ROOT}/Preset`,
	},
}

const SCHEMAS_SEAL = {
	Fingerprint: {
		file: 'Fingerprint.schema.json',
		exportName: 'FingerprintValidationFunction',
		$id: `${SCHEMA_ROOT}/Fingerprint`,
	},
	Seal: {
		file: 'Seal.schema.json',
		exportName: 'SealValidationFunction',
		$id: `${SCHEMA_ROOT}/Seal`,
	},
	SealedDoc: {
		file: 'SealedDoc.schema.json',
		exportName: 'SealedDocValidationFunction',
		$id: `${SCHEMA_ROOT}/SealedDoc`,
	},
	SealedSection: {
		file: 'SealedSection.schema.json',
		exportName: 'SealedSectionValidationFunction',
		$id: `${SCHEMA_ROOT}/SealedSection`,
	},
	SealedSubsection: {
		file: 'SealedSubsection.schema.json',
		exportName: 'SealedSubsectionValidationFunction',
		$id: `${SCHEMA_ROOT}/SealedSubsection`,
	},
	SealedBlock: {
		file: 'SealedBlock.schema.json',
		exportName: 'SealedBlockValidationFunction',
		$id: `${SCHEMA_ROOT}/SealedBlock`,
	},
}

const SCHEMAS_PROCESS = {
	InternalEvent: {
		file: 'InternalEvent.schema.json',
		exportName: 'InternalEventValidationFunction',
		$id: `${SCHEMA_ROOT}/InternalEvent`,
	},
	ExternalEvent: {
		file: 'ExternalEvent.schema.json',
		exportName: 'ExternalEventValidationFunction',
		$id: `${SCHEMA_ROOT}/ExternalEvent`,
	},
	Timeline: {
		file: 'Timeline.schema.json',
		exportName: 'TimelineValidationFunction',
		$id: `${SCHEMA_ROOT}/Timeline`,
	},
}

const SCHEMAS_IAM = {
	Grant: {
		file: 'Grant.schema.json',
		exportName: 'GrantValidationFunction',
		$id: `${SCHEMA_ROOT}/Grant`,
	},
	GrantCondition: {
		file: 'GrantCondition.schema.json',
		exportName: 'GrantConditionValidationFunction',
		$id: `${SCHEMA_ROOT}/GrantCondition`,
	},
	Principal: {
		file: 'Principal.schema.json',
		exportName: 'PrincipalValidationFunction',
		$id: `${SCHEMA_ROOT}/Principal`,
	},
	Resource: {
		file: 'Resource.schema.json',
		exportName: 'ResourceValidationFunction',
		$id: `${SCHEMA_ROOT}/Resource`,
	},
	Human: {
		file: 'Human.schema.json',
		exportName: 'HumanValidationFunction',
		$id: `${SCHEMA_ROOT}/Human`,
	},
	HumanPrincipal: {
		file: 'HumanPrincipal.schema.json',
		exportName: 'HumanPrincipalValidationFunction',
		$id: `${SCHEMA_ROOT}/HumanPrincipal`,
	},
	Role: {
		file: 'Role.schema.json',
		exportName: 'RoleValidationFunction',
		$id: `${SCHEMA_ROOT}/Role`,
	},
	Session: {
		file: 'Session.schema.json',
		exportName: 'SessionValidationFunction',
		$id: `${SCHEMA_ROOT}/Session`,
	},
	// Group: {
	// 	file: 'Group.schema.json',
	// 	exportName: 'GroupValidationFunction',
	// 	$id: `${SCHEMA_ROOT}/Group`,
	// },
}

const SCHEMAS_SEED = {
	FrontmatterBase: {
		file: 'FrontmatterBase.schema.json',
		exportName: 'FrontmatterBaseValidationFunction',
		$id: `${SCHEMA_ROOT}/FrontmatterBase`,
	},
	FrontmatterStructure: {
		file: 'FrontmatterStructure.schema.json',
		exportName: 'FrontmatterStructureValidationFunction',
		$id: `${SCHEMA_ROOT}/FrontmatterStructure`,
	},
	SeedBlock: {
		file: 'SeedBlock.schema.json',
		exportName: 'SeedBlockValidationFunction',
		$id: `${SCHEMA_ROOT}/SeedBlock`,
	},
	SeedMeta: {
		file: 'SeedMeta.schema.json',
		exportName: 'SeedMetaValidationFunction',
		$id: `${SCHEMA_ROOT}/SeedMeta`,
	},
	SeedSection: {
		file: 'SeedSection.schema.json',
		exportName: 'SeedSectionValidationFunction',
		$id: `${SCHEMA_ROOT}/SeedSection`,
	},
	SeedDoc: {
		file: 'SeedDoc.schema.json',
		exportName: 'SeedDocValidationFunction',
		$id: `${SCHEMA_ROOT}/SeedDoc`,
	},
}

const SCHEMAS_FORM = {
	FormBlock: {
		file: 'FormBlock.schema.json',
		exportName: 'FormBlockValidationFunction',
		$id: `${SCHEMA_ROOT}/FormBlock`,
	},
	FormSection: {
		file: 'FormSection.schema.json',
		exportName: 'FormSectionValidationFunction',
		$id: `${SCHEMA_ROOT}/FormSection`,
	},
	FormPreset: {
		file: 'FormPreset.schema.json',
		exportName: 'FormPresetValidationFunction',
		$id: `${SCHEMA_ROOT}/FormPreset`,
	},
	FormTag: {
		file: 'FormTag.schema.json',
		exportName: 'FormTagValidationFunction',
		$id: `${SCHEMA_ROOT}/FormTag`,
	},
	FormLanguage: {
		file: 'FormLanguage.schema.json',
		exportName: 'FormLanguageValidationFunction',
		$id: `${SCHEMA_ROOT}/FormLanguage`,
	},
	FormFormat: {
		file: 'FormFormat.schema.json',
		exportName: 'FormFormatValidationFunction',
		$id: `${SCHEMA_ROOT}/FormFormat`,
	},
}

const SCHEMAS_CONFIG = {
	...SCHEMAS_PRIMITIVES_BASE,
	...SCHEMAS_PRIMITIVES_ENUMS,
	...SCHEMAS_PRIMITIVES_WRAPPERS,
	...SCHEMAS_DOCUMENT,
	...SCHEMAS_SEAL,
	...SCHEMAS_PROCESS,
	...SCHEMAS_IAM,
	...SCHEMAS_SEED,
	...SCHEMAS_FORM,
}

export default SCHEMAS_CONFIG
