import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const GrantSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Grant`,
	title: 'Grant',
	type: 'object',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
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
		resource_type: {
			$ref: '#/$defs/resourceKind',
		},
		action: {
			$ref: '#/$defs/roleAction',
		},
		date_issued: {
			$ref: '#/$defs/dateString',
		},
		date_expiry: {
			$ref: '#/$defs/dateString',
		},
		date_revoked: {
			$ref: '#/$defs/dateString',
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
		'resource_type',
		'action',
		'date_issued',
		'issued_by',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		grantId: {
			$ref: `${SCHEMA_ROOT}/Grant#/$defs/uuid`,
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
