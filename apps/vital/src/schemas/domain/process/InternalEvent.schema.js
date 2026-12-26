import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const InternalEventSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/InternalEvent`,
	title: 'InternalEvent',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'InternalEvent description',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		date_emitted: {
			$ref: '#/$defs/dateString',
		},
		date_expiry: {
			$ref: '#/$defs/dateString',
		},
		note: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
	},
	required: ['schema_version', 'date_emitted', 'note'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default InternalEventSchema
