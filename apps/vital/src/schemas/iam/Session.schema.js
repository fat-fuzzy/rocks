import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const SessionSchema = defineSchema({
	type: 'object',
	properties: {
		schema_version: {
			$ref: '#/definitions/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {$ref: '#/definitions/uuid'},
		subject_id: {
			$ref: '#/definitions/uuid',
		}, // points at a Human (or machine principal)
		token_hash: {
			$ref: '#/definitions/hashValue',
		},
		date_issued: {
			$ref: '#/definitions/dateString',
		},
		date_expiry: {
			$ref: '#/definitions/dateString',
		},
		date_revoked: {
			$ref: '#/definitions/dateString',
		}, // absent = not revoked = active
	},
	required: ['id', 'subject_id', 'token_hash', 'date_issued', 'date_expiry'],
	additionalProperties: false,
})

export default SessionSchema
