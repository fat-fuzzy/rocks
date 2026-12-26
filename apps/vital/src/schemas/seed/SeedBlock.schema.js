import {defineSchema, anonymousSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'
import ProseSchema from '../primitives/Prose.schema.js'

const SeedBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SeedBlock',
	type: 'object',
	description:
		'Human-readable doc in markdown with front matter. Aim: to remain human-readable while seeding tiptap editors.',

	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		content: {
			$ref: '#/$defs/Prose',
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
		Prose: anonymousSchema(ProseSchema),
	},
})

export default SeedBlockSchema
