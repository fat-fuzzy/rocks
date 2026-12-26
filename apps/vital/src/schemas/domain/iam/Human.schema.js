import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const HumanSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Human`,
	title: 'Human',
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
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default HumanSchema
