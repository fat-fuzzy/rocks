import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const PrincipalSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Principal`,
	title: 'Principal',
	type: 'object',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/principalId',
		},
		principal_kind: {
			$ref: `${SCHEMA_ROOT}/PrincipalKind`,
		},
		date_created: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_updated: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
	},
	required: ['schema_version', 'id', 'kind', 'date_created'],
	unevaluatedProperties: false,
	$defs: {
		principalId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
	},
})

export default PrincipalSchema
