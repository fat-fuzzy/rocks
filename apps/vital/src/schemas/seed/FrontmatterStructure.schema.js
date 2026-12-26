import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const FrontmatterStructureSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FrontmatterStructure`,
	title: 'FrontmatterStructure',
	type: 'object',
	description:
		'Metadata that defines initial Doc seed structures for settings combinations',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		seed_type: {
			$ref: '#/$defs/seedType',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		format: {
			$ref: '#/$defs/slug',
		},
		sections: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: '#/$defs/slug',
			},
		},
		experience: {
			// FIXME: make generic : use subsections prop with group name
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
	},
	required: ['schema_version', 'format', 'sections'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default FrontmatterStructureSchema
