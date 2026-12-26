import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const FormSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormSection`,
	title: 'FormSection',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for Section create/update form',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		title: {
			$ref: '#/$defs/title',
		},
		formats: {
			$ref: '#/$defs/slug',
		},
	},
	required: ['name', 'rank'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default FormSectionSchema
