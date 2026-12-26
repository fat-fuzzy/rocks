import {SCHEMAS_ROOT} from './setup.js'

// key = schema name prefix, value = { file, exportName, $id, mode }

const SCHEMAS_PRIMITIVES = {
	DateStringValue: {
		file: 'DateStringValue.schema.json',
		exportName: 'DateStringValueValidationFunction',
		$id: `${SCHEMAS_ROOT}/DateStringValue`,
	},
	LanguageValue: {
		file: 'LanguageValue.schema.json',
		exportName: 'LanguageValueValidationFunction',
		$id: `${SCHEMAS_ROOT}/LanguageValue`,
	},
	PathValue: {
		file: 'PathValue.schema.json',
		exportName: 'PathValueValidationFunction',
		$id: `${SCHEMAS_ROOT}/PathValue`,
	},
	SlugValue: {
		file: 'SlugValue.schema.json',
		exportName: 'SlugValueValidationFunction',
		$id: `${SCHEMAS_ROOT}/SlugValue`,
	},
	UuidValue: {
		file: 'UuidValue.schema.json',
		exportName: 'UuidValueValidationFunction',
		$id: `${SCHEMAS_ROOT}/UuidValue`,
	},
	// Namespace: {
	// 	file: 'Namespace.schema.json',
	// 	exportName: 'NamespaceValidationFunction',
	// 	$id: `${SCHEMAS_ROOT}/Namespace`, // Comes from @fat-fuzzy validation as-is
	// },
	Prose: {
		file: 'Prose.schema.json',
		exportName: 'ProseValidationFunction',
		$id: `${SCHEMAS_ROOT}/Prose`,
	},
	Tag: {
		file: 'Tag.schema.json',
		exportName: 'TagValidationFunction',
		$id: `${SCHEMAS_ROOT}/Tag`,
	},
	TagGroup: {
		file: 'TagGroup.schema.json',
		exportName: 'TagGroupValidationFunction',
		$id: `${SCHEMAS_ROOT}/TagGroup`,
	},
	ExternalEvent: {
		file: 'ExternalEvent.schema.json',
		exportName: 'ExternalEventValidationFunction',
		$id: `${SCHEMAS_ROOT}/ExternalEvent`,
	},
	Fingerprint: {
		file: 'Fingerprint.schema.json',
		exportName: 'FingerprintValidationFunction',
		$id: `${SCHEMAS_ROOT}/Fingerprint`,
	},
}

const SCHEMAS_DOCUMENT = {
	DocMeta: {
		file: 'DocMeta.schema.json',
		exportName: 'DocMetaValidationFunction',
		$id: `${SCHEMAS_ROOT}/DocMeta`,
	},
	DocPath: {
		file: 'DocPath.schema.json',
		exportName: 'DocPathValidationFunction',
		$id: `${SCHEMAS_ROOT}/DocPath`,
	},
	Block: {
		file: 'Block.schema.json',
		exportName: 'BlockValidationFunction',
		$id: `${SCHEMAS_ROOT}/Block`,
	},
	Subsection: {
		file: 'Subsection.schema.json',
		exportName: 'SubsectionValidationFunction',
		$id: `${SCHEMAS_ROOT}/Subsection`,
	},
	Section: {
		file: 'Section.schema.json',
		exportName: 'SectionValidationFunction',
		$id: `${SCHEMAS_ROOT}/Section`,
	},
	Doc: {
		file: 'Doc.schema.json',
		exportName: 'DocValidationFunction',
		$id: `${SCHEMAS_ROOT}/Doc`,
	},
	Preset: {
		file: 'Preset.schema.json',
		exportName: 'PresetValidationFunction',
		$id: `${SCHEMAS_ROOT}/Preset`,
	},
}

const SCHEMAS_SEAL = {
	Seal: {
		file: 'Seal.schema.json',
		exportName: 'SealValidationFunction',
		$id: `${SCHEMAS_ROOT}/Seal`,
	},
	SealedSection: {
		file: 'SealedSection.schema.json',
		exportName: 'SealedSectionValidationFunction',
		$id: `${SCHEMAS_ROOT}/SealedSection`,
	},
	SealedSubsection: {
		file: 'SealedSubsection.schema.json',
		exportName: 'SealedSubsectionValidationFunction',
		$id: `${SCHEMAS_ROOT}/SealedSubsection`,
	},
	SealedBlock: {
		file: 'SealedBlock.schema.json',
		exportName: 'SealedBlockValidationFunction',
		$id: `${SCHEMAS_ROOT}/SealedBlock`,
	},
}

const SCHEMAS_PROCESS = {
	Offer: {
		file: 'Offer.schema.json',
		exportName: 'OfferValidationFunction',
		$id: `${SCHEMAS_ROOT}/Offer`,
	},
	Candidature: {
		file: 'Candidature.schema.json',
		exportName: 'CandidatureValidationFunction',
		$id: `${SCHEMAS_ROOT}/Candidature`,
	},
}

const SCHEMAS_IAM = {
	Grant: {
		file: 'Grant.schema.json',
		exportName: 'GrantValidationFunction',
		$id: `${SCHEMAS_ROOT}/Grant`,
	},
	GrantCondition: {
		file: 'GrantCondition.schema.json',
		exportName: 'GrantConditionValidationFunction',
		$id: `${SCHEMAS_ROOT}/GrantCondition`,
	},
	Principal: {
		file: 'Principal.schema.json',
		exportName: 'PrincipalValidationFunction',
		$id: `${SCHEMAS_ROOT}/Principal`,
	},
	Resource: {
		file: 'Resource.schema.json',
		exportName: 'ResourceValidationFunction',
		$id: `${SCHEMAS_ROOT}/Resource`,
	},
	Human: {
		file: 'Human.schema.json',
		exportName: 'HumanValidationFunction',
		$id: `${SCHEMAS_ROOT}/Human`,
	},
	Role: {
		file: 'Role.schema.json',
		exportName: 'RoleValidationFunction',
		$id: `${SCHEMAS_ROOT}/Role`,
	},
	Session: {
		file: 'Session.schema.json',
		exportName: 'SessionValidationFunction',
		$id: `${SCHEMAS_ROOT}/Session`,
	},
	// Group: {
	// 	file: 'Group.schema.json',
	// 	exportName: 'GroupValidationFunction',
	// 	$id: `${SCHEMAS_ROOT}/Group`,
	// },
}

const SCHEMAS_SEED = {
	FrontmatterBase: {
		file: 'FrontmatterBase.schema.json',
		exportName: 'FrontmatterBaseValidationFunction',
		$id: `${SCHEMAS_ROOT}/FrontmatterBase`,
	},
	FrontmatterStructure: {
		file: 'FrontmatterStructure.schema.json',
		exportName: 'FrontmatterStructureValidationFunction',
		$id: `${SCHEMAS_ROOT}/FrontmatterStructure`,
	},
}

const SCHEMAS_FORM = {
	FormBlock: {
		file: 'FormBlock.schema.json',
		exportName: 'FormBlockValidationFunction',
		$id: `${SCHEMAS_ROOT}/FormBlock`,
	},
	FormSection: {
		file: 'FormSection.schema.json',
		exportName: 'FormSectionValidationFunction',
		$id: `${SCHEMAS_ROOT}/FormSection`,
	},
	FormPreset: {
		file: 'FormPreset.schema.json',
		exportName: 'FormPresetValidationFunction',
		$id: `${SCHEMAS_ROOT}/FormPreset`,
	},
	FormTag: {
		file: 'FormTag.schema.json',
		exportName: 'FormTagValidationFunction',
		$id: `${SCHEMAS_ROOT}/FormTag`,
	},
	FormLanguage: {
		file: 'FormLanguage.schema.json',
		exportName: 'FormLanguageValidationFunction',
		$id: `${SCHEMAS_ROOT}/FormLanguage`,
	},
	FormFormat: {
		file: 'FormFormat.schema.json',
		exportName: 'FormFormatValidationFunction',
		$id: `${SCHEMAS_ROOT}/FormFormat`,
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
