import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const RoleActionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/RoleAction`,
	title: 'RoleAction',
	description: 'Action assigned to a Role',
	type: 'string',
	enum: ['read', 'write'],
})

export default RoleActionSchema
