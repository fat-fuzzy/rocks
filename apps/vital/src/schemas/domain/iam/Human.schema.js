import {schemas} from '@fat-fuzzy/validation'
import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const externalBase = schemas.BaseSchema

const HumanSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Human`,
	title: 'Human',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/principalId',
		},
		principal_kind: {
			$ref: `${SCHEMA_ROOT}/PrincipalKind`,
			const: 'human',
		},
		username: {
			$ref: '#/$defs/username',
		},
		email: {
			$ref: '#/$defs/email',
		},
	},
	required: ['id', 'kind', 'username'],
	unevaluatedProperties: false,
	$defs: {
		// FIXME: split base schemas and remove this
		email: externalBase.email,
		username: externalBase.username,
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default HumanSchema
