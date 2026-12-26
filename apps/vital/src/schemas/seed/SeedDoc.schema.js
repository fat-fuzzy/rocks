import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const SeedDocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedDoc`,
	title: 'SeedDoc',
	type: 'object',
	description: 'Markdown Docs parsed and ready for initial app data seed',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		seed_type: {
			$ref: '#/$defs/seedType',
		},
		language: {
			$ref: '#/$defs/docLanguage',
		},
		format: {
			$ref: '#/$defs/slug',
		},
		sections: {
			type: 'array',
			items: {
				type: 'array',
				items: {
					$ref: `${SCHEMA_ROOT}/SeedSection`,
				},
			},
		},
	},
	required: ['schema_version', 'language', 'format', 'sections'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SeedDocSchema
