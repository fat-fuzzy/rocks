import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const TagSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Tag',
	$ref: '#/$defs/slug',
	$defs: {
		...BaseSchema,
	},
})

export default TagSchema
