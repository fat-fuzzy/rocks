import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const FormTagSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormTag`,
	title: 'FormTag',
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
		...BaseSchema,
	},
})

export default FormTagSchema
