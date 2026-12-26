import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema, anonymousSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'
import DocPathSchema from '../primitives/DocPath.schema.js'

const FrontmatterStructureSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/FrontmatterStructure',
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
			$ref: '#/$defs/DocPath',
		},
		format: {
			$ref: '#/$defs/slug',
		},
		sections: {
			type: 'array',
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
		DocPath: anonymousSchema(DocPathSchema),
	},
})

export default FrontmatterStructureSchema
