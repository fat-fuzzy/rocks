import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'

import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const DocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Doc`,
	title: 'Doc',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Domain definitions of Doc data',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/uuid', // FIXME: resourceId
		},
		meta: {
			$ref: `${SCHEMA_ROOT}/DocMeta`,
		},
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		sections: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/Section`,
			},
		},
	},
	required: ['schema_version', 'id', 'meta', 'path', 'sections'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Prose: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		Subsection: {
			$ref: `${SCHEMA_ROOT}/Subsection`,
		},
		Block: {
			$ref: `${SCHEMA_ROOT}/Block`,
		},
	},
})

export default DocSchema
