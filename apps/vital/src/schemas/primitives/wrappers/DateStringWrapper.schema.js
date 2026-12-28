import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const DateStringWrapperSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DateStringWrapper`,
	title: 'DateStringWrapper',
	type: 'object',
	description: 'Validation schema for a Date string',
	properties: {
		value: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
	},
	required: ['value'],
	additionalProperties: false,
})

export default DateStringWrapperSchema
