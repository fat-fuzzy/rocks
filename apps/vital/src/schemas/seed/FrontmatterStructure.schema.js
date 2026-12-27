import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FrontmatterStructureSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FrontmatterStructure`,
	title: 'FrontmatterStructure',
	type: 'object',
	description:
		'Metadata that defines initial Doc seed structures for settings combinations',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		seed_type: {
			$ref: `${SCHEMA_ROOT}/SeedType`,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		format: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		sections: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
			},
		},
		experience: {
			// FIXME: deprecate : use subsections with group name per experience item
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
			},
		},
	},
	required: ['schema_version', 'format', 'sections'],
	additionalProperties: false,
})

export default FrontmatterStructureSchema
