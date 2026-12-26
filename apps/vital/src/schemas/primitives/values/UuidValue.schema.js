import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../Base.schema.js'

const UuidValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/UuidValue`,
	title: 'UuidValue',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for a Uuid',
		},
		value: {
			$ref: '#/$defs/uuid',
		},
	},
	required: ['value'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default UuidValueSchema
