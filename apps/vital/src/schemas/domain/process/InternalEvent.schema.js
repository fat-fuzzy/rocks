import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const InternalEventSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/InternalEvent`,
	title: 'InternalEvent',
	type: 'object',
	description: 'InternalEvent description',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		date_emitted: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_expiry: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		note: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
	},
	required: ['schema_version', 'date_emitted', 'note'],
	additionalProperties: false,
})

export default InternalEventSchema
