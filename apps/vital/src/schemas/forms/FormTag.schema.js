import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FormTagSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormTag`,
	title: 'FormTag',
	type: 'object',
	description: 'Validation schema for Tag create/update form',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		group: {
			type: 'string',
			maxLength: 64,
			// $ref: `${SCHEMA_ROOT}/Slug`, FIXME: test
		},
		groups: {
			type: 'string',
			maxLength: 64,
			// $ref: `${SCHEMA_ROOT}/Slug`, FIXME: test
		},
		groupTitle: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		type: {
			type: 'string',
			pattern: 'radio',
		},
	},
	required: ['name', 'group'],
	additionalProperties: false,
})

export default FormTagSchema
