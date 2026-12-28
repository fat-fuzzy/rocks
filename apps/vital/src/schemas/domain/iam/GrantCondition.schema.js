import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const GrantConditionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/GrantCondition`,
	title: 'GrantCondition',
	type: 'object',
	description: 'WIP - Access conditions assignable to a Grant row',
	properties: {
		id: {
			$ref: '#/$defs/conditionId',
		},
		condition: {
			oneOf: [
				{
					$ref: `${SCHEMA_ROOT}/Ipv4`,
				},
			],
		},
	},
	required: ['id', 'condition'],
	additionalProperties: false,
	$defs: {
		conditionId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
	},
})

export default GrantConditionSchema
