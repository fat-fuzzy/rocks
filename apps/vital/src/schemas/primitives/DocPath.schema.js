import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const DocPathSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DocPath`,
	title: 'DocPath',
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
