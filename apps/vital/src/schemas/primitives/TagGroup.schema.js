import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const TagGroupSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/TagGroup`,
	title: 'TagGroup',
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
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Tag`,
			},
		},
	},
	required: ['name', 'title'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default TagGroupSchema
