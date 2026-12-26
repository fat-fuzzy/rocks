import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import ProseSchema from '../../primitives/Prose.schema.js'

const BlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Block',
	type: 'object',
	properties: {
		content_type: {
			$ref: '#/$defs/docContentType', // generated at OPFS write
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		group: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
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
		parentId: {
			$ref: '#/$defs/uuid',
		},
	},
	required: [
		'id',
		'name',
		'rank',
		'content',
		'content_type',
		'parentId',
		'tags',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Prose: anonymousSchema(ProseSchema),
	},
})

export default BlockSchema
