import {patterns} from '@fat-fuzzy/validation'

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {QUERY_STRING_PATTERN} = patterns

const QuerySchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Query`,
	description: 'Validates query pattern and allowed length',
	title: 'Query',
	type: 'string',
	allOf: [
		{pattern: QUERY_STRING_PATTERN},
		{minLength: 1},
		{maxLength: 10000}, // arbitrary for now, adjust as necessary
	],
})

export default QuerySchema
