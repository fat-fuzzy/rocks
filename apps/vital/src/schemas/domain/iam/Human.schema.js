import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

import PrincipalSchema from './Principal.schema.js'

const HumanSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Human',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/principalId',
		},
		kind: {
			$ref: '#/$defs/principalKind',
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
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Principal: anonymousSchema(PrincipalSchema),
		principalId: {$ref: '#/$defs/Principal/$defs/principalId'},
	},
})

export default HumanSchema
