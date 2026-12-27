import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FormLanguageSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormLanguage`,
	title: 'FormLanguage',
	type: 'object',
	description: 'Validation schema for Language create/update form',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/DocLanguage`,
		},
		sourceLanguage: {
			type: 'string',
			// $ref: `${SCHEMA_ROOT}/DocLanguage`, FIXME: test
		},
	},
	required: ['name'],
	additionalProperties: false,
})

export default FormLanguageSchema
