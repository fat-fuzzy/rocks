import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema, anonymousSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'
import SeedSectionSchema from './SeedSection.schema.js'

const SeedDocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SeedDoc',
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
					$ref: '#/$defs/SeedSection',
				},
			},
		},
	},
	required: ['schema_version', 'language', 'format', 'sections'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		SeedSection: anonymousSchema(SeedSectionSchema),
		DocPath: {$ref: '#/$defs/SeedSection/$defs/DocPath'},
		SeedMeta: {$ref: '#/$defs/SeedSection/$defs/SeedMeta'},
		Prose: {$ref: '#/$defs/SeedSection/$defs/Prose'},
		SeedBlock: {$ref: '#/$defs/SeedSection/$defs/SeedMeta/$defs/SeedBlock'},
	},
})

export default SeedDocSchema
