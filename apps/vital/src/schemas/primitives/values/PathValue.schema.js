import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../Base.schema.js'

const PathValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/PathValue`,
	title: 'PathValue',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for a Path',
		},
		value: {
			$ref: '#/$defs/path',
		},
	},
	required: ['value'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default PathValueSchema
