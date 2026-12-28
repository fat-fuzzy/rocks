import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const UuidWrapperSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/UuidWrapper`,
	title: 'UuidWrapper',
	type: 'object',
	description: 'Validation schema for a Uuid',
	properties: {
		value: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
	},
	required: ['value'],
	additionalProperties: false,
})

export default UuidWrapperSchema
