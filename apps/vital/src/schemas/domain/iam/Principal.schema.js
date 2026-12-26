import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const PrincipalSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Principal`,
	title: 'Principal',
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
	unevaluatedProperties: false,
	$defs: {
		...BaseSchema,
		principalId: {
			$ref: '#/$defs/uuid',
		},
	},
})

export default PrincipalSchema
