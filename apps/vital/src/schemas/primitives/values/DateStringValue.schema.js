import {defineSchema} from '../../index.js'

import BaseSchema from '../Base.schema.js'

const DateStringValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/DateStringValue',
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
