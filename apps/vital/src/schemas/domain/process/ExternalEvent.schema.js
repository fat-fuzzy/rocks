import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const ExternalEventSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/ExternalEvent`,
	title: 'ExternalEvent',
	type: 'object',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		type: {
			$ref: `${SCHEMA_ROOT}/EventType`,
		},
		date_emitted: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		note: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
	},
	required: ['type', 'date_emitted'],
	additionalProperties: false,
})

export default ExternalEventSchema
