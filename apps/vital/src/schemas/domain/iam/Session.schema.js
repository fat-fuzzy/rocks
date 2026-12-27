import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SessionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Session`,
	title: 'Session',
	type: 'object',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/sessionId',
		},
		subject_id: {
			$ref: '#/$defs/principalId',
		},
		token_hash: {
			$ref: `${SCHEMA_ROOT}/Fingerprint`,
		},
		date_issued: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_expiry: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_revoked: {
			description: 'If absent = not revoked = active',
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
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
		sessionId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default SessionSchema
