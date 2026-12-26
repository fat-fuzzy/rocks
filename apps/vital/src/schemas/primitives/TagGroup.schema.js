import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const TagGroupSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/TagGroup',
	type: 'object',
	properties: {
		name: {$ref: '#/$defs/slug'},
		title: {$ref: '#/$defs/text'},
		type: {
			type: 'string',
			pattern: 'radio',
		},
		items: {
			type: 'array',
			items: {$ref: '#/$defs/slug'},
		},
	},
	required: ['name', 'title', 'items'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default TagGroupSchema
