import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const SeedDocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedDoc`,
	title: 'SeedDoc',
	type: 'object',
	description: 'Markdown Docs parsed and ready for initial app data seed',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		seed_type: {
			$ref: `${SCHEMA_ROOT}/SeedType`,
		},
		language: {
			$ref: `${SCHEMA_ROOT}/DocLanguage`,
		},
		format: {
			$ref: `${SCHEMA_ROOT}/Slug`,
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
})

export default SeedDocSchema
