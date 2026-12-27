import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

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
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		date_created: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_updated: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		actions: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/RoleAction`,
			},
		},
	},
	required: ['id', 'rolename', 'date_created'],
	additionalProperties: false,
	$defs: {
		roleId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
	},
})

export default RoleSchema
