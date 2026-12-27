import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const DocContentTypeSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DocContentType`,
	description: '[WIP] Document types - used for app logic and display',
	title: 'DocContentType',
	oneOf: [
		{
			type: 'string',
			enum: ['section', 'block', 'seed', 'doc-root', 'preset'],
		},
		{
			type: 'null',
		},
	],
})

export default DocContentTypeSchema
