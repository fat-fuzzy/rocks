import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import FormBaseSchema from '../primitives/FormBase.schema.js'

const FormLanguageSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/FormLanguage',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for Language create/update form',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: '#/$defs/docLanguage',
		},
		sourceLanguage: {
			type: 'string',
		},
	},
	required: ['name'],
	additionalProperties: false,
	$defs: {
		...FormBaseSchema,
	},
})

export default FormLanguageSchema
