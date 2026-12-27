import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FormFormatSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormFormat`,
	title: 'FormFormat',
	type: 'object',
	description: 'Validation schema for Format create/update form',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		sourceFormat: {
			type: 'string',
		},
	},
	required: ['name'],
	additionalProperties: false,
})

export default FormFormatSchema
