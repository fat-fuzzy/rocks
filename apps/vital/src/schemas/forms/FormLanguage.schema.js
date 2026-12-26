import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const FormLanguageSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormLanguage`,
	title: 'FormLanguage',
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
		...BaseSchema,
	},
})

export default FormLanguageSchema
