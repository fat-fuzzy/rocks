// per-schema: 'extend' merges with built-in, 'replace' fully substitutes it
// key = built-in schema name, value = { file, exportName, $id, mode }
const SCHEMAS_CONFIG = {
	DateStringValue: {
		file: 'DateStringValue.schema.json',
		exportName: 'DateStringValueValidationFunction',
		$id: '#/definitions/DateStringValue',
		mode: 'replace',
	},
	LanguageValue: {
		file: 'LanguageValue.schema.json',
		exportName: 'LanguageValueValidationFunction',
		$id: '#/definitions/LanguageValue',
		mode: 'replace',
	},
	PathValue: {
		file: 'PathValue.schema.json',
		exportName: 'PathValueValidationFunction',
		$id: '#/definitions/PathValue',
		mode: 'replace',
	},
	SlugValue: {
		file: 'SlugValue.schema.json',
		exportName: 'SlugValueValidationFunction',
		$id: '#/definitions/SlugValue',
		mode: 'replace',
	},
	UuidValue: {
		file: 'UuidValue.schema.json',
		exportName: 'UuidValueValidationFunction',
		$id: '#/definitions/UuidValue',
		mode: 'replace',
	},
	Tag: {
		file: 'Tag.schema.json',
		exportName: 'TagValidationFunction',
		$id: '#/definitions/Tag',
		mode: 'replace',
	},
	TagGroup: {
		file: 'TagGroup.schema.json',
		exportName: 'TagGroupValidationFunction',
		$id: '#/definitions/TagGroup',
		mode: 'replace',
	},
	Prose: {
		file: 'Prose.schema.json',
		exportName: 'ProseValidationFunction',
		$id: '#/definitions/Prose',
		mode: 'replace',
	},
	Namespace: {
		file: 'Namespace.schema.json',
		exportName: 'NamespaceValidationFunction',
		$id: '#/definitions/NamespaceSchema', // Comes from @fat-fuzzy validation as-is
		mode: 'replace',
	},
	DocMeta: {
		file: 'DocMeta.schema.json',
		exportName: 'DocMetaValidationFunction',
		$id: '#/definitions/DocMeta',
		mode: 'replace',
	},
	DocPath: {
		file: 'DocPath.schema.json',
		exportName: 'DocPathValidationFunction',
		$id: '#/definitions/DocPath',
		mode: 'replace',
	},
	Block: {
		file: 'Block.schema.json',
		exportName: 'BlockValidationFunction',
		$id: '#/definitions/Block',
		mode: 'replace',
	},
	Subsection: {
		file: 'Subsection.schema.json',
		exportName: 'SubsectionValidationFunction',
		$id: '#/definitions/Subsection',
		mode: 'replace',
	},
	Section: {
		file: 'Section.schema.json',
		exportName: 'SectionValidationFunction',
		$id: '#/definitions/Section',
		mode: 'replace',
	},
	Doc: {
		file: 'Doc.schema.json',
		exportName: 'DocValidationFunction',
		$id: '#/definitions/Doc',
		mode: 'replace',
	},
	Preset: {
		file: 'Preset.schema.json',
		exportName: 'PresetValidationFunction',
		$id: '#/definitions/Preset',
		mode: 'replace',
	},
	Offer: {
		file: 'Offer.schema.json',
		exportName: 'OfferValidationFunction',
		$id: '#/definitions/Offer',
		mode: 'replace',
	},
	Seal: {
		file: 'Seal.schema.json',
		exportName: 'SealValidationFunction',
		$id: '#/definitions/Seal',
		mode: 'replace',
	},
	Candidature: {
		file: 'Candidature.schema.json',
		exportName: 'CandidatureValidationFunction',
		$id: '#/definitions/Candidature',
		mode: 'replace',
	},
	Human: {
		file: 'Human.schema.json',
		exportName: 'HumanValidationFunction',
		$id: '#/definitions/Human',
		mode: 'replace',
	},
	Role: {
		file: 'Role.schema.json',
		exportName: 'RoleValidationFunction',
		$id: '#/definitions/Role',
		mode: 'replace',
	},
	Group: {
		file: 'Group.schema.json',
		exportName: 'GroupValidationFunction',
		$id: '#/definitions/Group',
		mode: 'replace',
	},
	Session: {
		file: 'Session.schema.json',
		exportName: 'SessionValidationFunction',
		$id: '#/definitions/Session',
		mode: 'replace',
	},
	FormBlock: {
		file: 'FormBlock.schema.json',
		exportName: 'FormBlockValidationFunction',
		$id: '#/definitions/FormBlock',
		mode: 'replace',
	},
	FormSection: {
		file: 'FormSection.schema.json',
		exportName: 'FormSectionValidationFunction',
		$id: '#/definitions/FormSection',
		mode: 'replace',
	},
	FormPreset: {
		file: 'FormPreset.schema.json',
		exportName: 'FormPresetValidationFunction',
		$id: '#/definitions/FormPreset',
		mode: 'replace',
	},
	FormTag: {
		file: 'FormTag.schema.json',
		exportName: 'FormTagValidationFunction',
		$id: '#/definitions/FormTag',
		mode: 'replace',
	},
	FormLanguage: {
		file: 'FormLanguage.schema.json',
		exportName: 'FormLanguageValidationFunction',
		$id: '#/definitions/FormLanguage',
		mode: 'replace',
	},
	FormFormat: {
		file: 'FormFormat.schema.json',
		exportName: 'FormFormatValidationFunction',
		$id: '#/definitions/FormFormat',
		mode: 'replace',
	},
	FrontmatterBase: {
		file: 'FrontmatterBase.schema.json',
		exportName: 'FrontmatterBaseValidationFunction',
		$id: '#/definitions/FrontmatterBase',
		mode: 'replace',
	},
	FrontmatterStructure: {
		file: 'FrontmatterStructure.schema.json',
		exportName: 'FrontmatterStructureValidationFunction',
		$id: '#/definitions/FrontmatterStructure',
		mode: 'replace',
	},
}

export default SCHEMAS_CONFIG
