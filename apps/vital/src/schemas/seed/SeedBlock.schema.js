import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const SeedBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedBlock`,
	title: 'SeedBlock',
	type: 'object',
	description:
		'Human-readable doc in markdown with front matter. Aim: to remain human-readable while seeding tiptap editors.',

	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		tags: {
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
	},
	required: ['name', 'content', 'parent', 'tags'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SeedBlockSchema
