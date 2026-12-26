import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

import BlockSchema from './Block.schema.js'

const SubsectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Subsection',
	type: 'object',
	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		parent: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		blocks: {
			type: 'array',
			items: {
				$ref: '#/$defs/Block',
			},
		},
	},
	required: ['name', 'rank', 'parent', 'blocks'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Block: anonymousSchema(BlockSchema),
		Prose: {$ref: '#/$defs/Block/$defs/Prose'},
	},
})

export default SubsectionSchema
