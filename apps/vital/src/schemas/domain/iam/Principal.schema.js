import {SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const PrincipalSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Principal',
	type: 'object',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/principalId',
		},
		kind: {
			$ref: '#/$defs/principalKind',
		},
		date_created: {
			$ref: '#/$defs/dateString',
		},
		date_updated: {
			$ref: '#/$defs/dateString',
		},
	},
	required: ['schema_version', 'id', 'kind', 'date_created'],
	additionalProperties: false,
	unevaluatedProperties: false,
	$defs: {
		...BaseSchema,
		principalId: {$ref: '#/$defs/uuid'},
	},
})

export default PrincipalSchema
