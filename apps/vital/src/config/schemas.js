import {SCHEMA_ROOT} from './setup.js'

// key = schema name prefix, value = { file, exportName, $id, mode }

const SCHEMAS_PRIMITIVES = {
	DateStringValue: {
		file: 'DateStringValue.schema.json',
		exportName: 'DateStringValueValidationFunction',
		$id: `${SCHEMA_ROOT}/DateStringValue`,
	},
	LanguageValue: {
		file: 'LanguageValue.schema.json',
		exportName: 'LanguageValueValidationFunction',
		$id: `${SCHEMA_ROOT}/LanguageValue`,
	},
	PathValue: {
		file: 'PathValue.schema.json',
		exportName: 'PathValueValidationFunction',
		$id: `${SCHEMA_ROOT}/PathValue`,
	},
	SlugValue: {
		file: 'SlugValue.schema.json',
		exportName: 'SlugValueValidationFunction',
		$id: `${SCHEMA_ROOT}/SlugValue`,
	},
	UuidValue: {
		file: 'UuidValue.schema.json',
		exportName: 'UuidValueValidationFunction',
		$id: `${SCHEMA_ROOT}/UuidValue`,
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
	Fingerprint: {
		file: 'Fingerprint.schema.json',
		exportName: 'FingerprintValidationFunction',
		$id: `${SCHEMA_ROOT}/Fingerprint`,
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
	SealedDoc: {
		file: 'SealedDoc.schema.json',
		exportName: 'SealValidationFunction',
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
	...SCHEMAS_PRIMITIVES,
	...SCHEMAS_DOCUMENT,
	...SCHEMAS_SEAL,
	...SCHEMAS_PROCESS,
	...SCHEMAS_IAM,
	...SCHEMAS_SEED,
	...SCHEMAS_FORM,
}

export default SCHEMAS_CONFIG
