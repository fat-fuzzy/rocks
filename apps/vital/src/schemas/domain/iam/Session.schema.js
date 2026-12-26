import {SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

import PrincipalSchema from './Principal.schema.js'

const SessionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Session',
	type: 'object',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		subject_id: {
			$ref: '#/$defs/principalId',
		},
		token_hash: {
			$ref: '#/$defs/hashValue',
		},
		date_issued: {
			$ref: '#/$defs/dateString',
		},
		date_expiry: {
			$ref: '#/$defs/dateString',
		},
		date_revoked: {
			$ref: '#/$defs/dateString',
		}, // absent = not revoked = active
	},
	required: [
		'schema_version',
		'id',
		'subject_id',
		'token_hash',
		'date_issued',
		'date_expiry',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Principal: anonymousSchema(PrincipalSchema),
		principalId: {$ref: '#/$defs/Principal/$defs/principalId'},
	},
})

export default SessionSchema
