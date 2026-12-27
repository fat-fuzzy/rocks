import {patterns} from '@fat-fuzzy/validation'

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {DATE_STRING_PATTERN} = patterns

const DateStringSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DateString`,
	description: 'Validates dates string pattern and allowed length',
	title: 'DateString',
	oneOf: [
		{
			type: 'string',
			allOf: [{pattern: DATE_STRING_PATTERN}, {minLength: 10}, {maxLength: 10}],
		},
		{
			type: 'null',
		},
	],
})

export default DateStringSchema
