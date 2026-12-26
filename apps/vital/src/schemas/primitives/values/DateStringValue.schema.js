import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../Base.schema.js'

const DateStringValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DateStringValue`,
	title: 'DateStringValue',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for a Date string',
		},
		value: {
			$ref: '#/$defs/dateString',
		},
	},
	required: ['value'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default DateStringValueSchema
