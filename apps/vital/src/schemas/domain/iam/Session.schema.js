import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const SessionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Session`,
	title: 'Session',
	type: 'object',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/sessionId',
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
		sessionId: {
			$ref: `#/$defs/uuid`,
		},
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default SessionSchema
