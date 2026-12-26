import {defineSchema} from '../../index.js'

import BaseSchema from '../Base.schema.js'

const SlugValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SlugValue',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for a Slug',
		},
		value: {
			$ref: '#/$defs/slug',
		},
	},
	required: ['value'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SlugValueSchema
