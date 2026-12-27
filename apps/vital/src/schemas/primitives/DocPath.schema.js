import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const DocPathSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DocPath`,
	title: 'DocPath',
	type: 'object',
	properties: {
		filename: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		filetype: {
			$ref: `${SCHEMA_ROOT}/FileExt`,
		},
		parent: {
			$ref: `${SCHEMA_ROOT}/Path`,
		},
	},
	required: ['filename', 'filetype'],
	additionalProperties: false,
})

export default DocPathSchema
