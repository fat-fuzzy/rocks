import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const RoleSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Role`,
	title: 'Role',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/roleId',
		},
		rolename: {
			$ref: '#/$defs/slug',
		},
		date_created: {
			$ref: '#/$defs/dateString',
		},
		date_updated: {
			$ref: '#/$defs/dateString',
		},
		actions: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: '#/$defs/roleAction',
			},
		},
	},
	required: ['id', 'rolename', 'date_created'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		roleId: {$ref: '#/$defs/uuid'},
	},
})

export default RoleSchema
