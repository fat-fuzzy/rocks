import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const ExternalEventSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/ExternalEvent`,
	type: 'object',
	properties: {
		type: {
			$ref: '#/$defs/eventType',
		},
		date_event: {
			$ref: '#/$defs/dateString',
		},
		note: {
			$ref: '#/$defs/text',
		},
		seal_id: {
			$ref: '#/$defs/uuid',
		}, // optional link to a seal
	},
	required: ['type', 'date_event'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default ExternalEventSchema
