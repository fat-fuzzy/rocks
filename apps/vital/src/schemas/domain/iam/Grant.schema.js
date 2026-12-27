import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const GrantSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Grant`,
	title: 'Grant',
	type: 'object',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/grantId',
		},
		subject_id: {
			$ref: '#/$defs/principalId',
		},
		subject_role: {
			$ref: '#/$defs/roleId',
			description: 'Present or absent, never NULL',
		},
		resource_id: {
			$ref: '#/$defs/resourceId',
		},
		resource_kind: {
			$ref: `${SCHEMA_ROOT}/ResourceKind`,
		},
		action: {
			$ref: `${SCHEMA_ROOT}/RoleAction`,
		},
		date_issued: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_expiry: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_revoked: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		issued_by: {
			$ref: '#/$defs/principalId',
		},
		conditions: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: '#/$defs/conditionId',
			},
		},
	},
	required: [
		'schema_version',
		'id',
		'subject_id',
		'resource_kind',
		'action',
		'date_issued',
		'issued_by',
	],
	additionalProperties: false,
	$defs: {
		grantId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
		roleId: {
			$ref: `${SCHEMA_ROOT}/Role#/$defs/roleId`,
		},
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Resource#/$defs/resourceId`,
		},
		conditionId: {
			$ref: `${SCHEMA_ROOT}/GrantCondition#/$defs/conditionId`,
		},
	},
})

export default GrantSchema
