import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FormSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormSection`,
	title: 'FormSection',
	type: 'object',
	description: 'Validation schema for Section create/update form',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		title: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		formats: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
	},
	required: ['name', 'rank'],
	additionalProperties: false,
})

export default FormSectionSchema
