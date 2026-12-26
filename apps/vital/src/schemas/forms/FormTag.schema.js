import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import FormBaseSchema from '../primitives/FormBase.schema.js'

const FormTagSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/FormTag',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for Tag create/update form',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: '#/$defs/slug',
		},
		group: {
			type: 'string',
			maxLength: 64,
		},
		groups: {
			type: 'string',
			maxLength: 64,
		},
		groupTitle: {
			$ref: '#/$defs/title',
		},
		type: {
			type: 'string',
			pattern: 'radio',
		},
	},
	required: ['name', 'group'],
	additionalProperties: false,
	$defs: {
		...FormBaseSchema,
	},
})

export default FormTagSchema
