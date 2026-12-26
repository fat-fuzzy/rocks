import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const DocPathSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/DocPath',
	type: 'object',
	properties: {
		filename: {
			$ref: '#/$defs/slug',
		},
		filetype: {
			$ref: '#/$defs/fileExt',
		},
		parent: {
			$ref: '#/$defs/path',
		},
	},
	required: ['filename', 'filetype'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default DocPathSchema
