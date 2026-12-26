import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const GrantConditionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/GrantCondition',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/conditionId',
		},
		condition: {
			oneOf: [
				{
					$ref: '#/$defs/ipv4',
				},
			],
		},
	},
	required: ['id', 'condition'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		conditionId: {
			$ref: '#/$defs/uuid',
		},
	},
})

export default GrantConditionSchema
