import {SCHEMA_ROOT} from '../../../config/setup.js'

import {defineSchema} from '../../index.js'

const DocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Doc`,
	title: 'Doc',
	type: 'object',
	description: 'A generic text document',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
		},
		content_type: {const: 'doc-root'},
		id: {
			$ref: '#/$defs/resourceId',
		},
		meta: {
			$ref: `${SCHEMA_ROOT}/DocMeta`,
		},
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		sections: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Section`,
			},
		},
	},
	required: ['id', 'meta', 'path', 'sections'],
	additionalProperties: false,
	$defs: {
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Resource#/$defs/resourceId`,
		},
	},
})

export default DocSchema
