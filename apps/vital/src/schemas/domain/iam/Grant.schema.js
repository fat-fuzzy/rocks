import {SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

import PrincipalSchema from './Principal.schema.js'
import ResourceSchema from './Resource.schema.js'
import RoleSchema from './Role.schema.js'
import GrantConditionSchema from './GrantCondition.schema.js'

const GrantSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Grant',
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
		grantId: {$ref: '#/$defs/uuid'},
		Principal: anonymousSchema(PrincipalSchema),
		Role: anonymousSchema(RoleSchema),
		Resource: anonymousSchema(ResourceSchema),
		GrantCondition: anonymousSchema(GrantConditionSchema),
		conditionId: {
			$ref: '#/$defs/GrantCondition/$defs/conditionId',
		},
		principalId: {$ref: '#/$defs/Principal/$defs/principalId'},
		resourceId: {$ref: '#/$defs/Resource/$defs/resourceId'},
		roleId: {$ref: '#/$defs/Role/$defs/roleId'},
	},
})

export default GrantSchema
