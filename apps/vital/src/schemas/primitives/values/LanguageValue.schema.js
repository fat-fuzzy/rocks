import {defineSchema} from '../../index.js'

import BaseSchema from '../Base.schema.js'

const LanguageValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/LanguageValue',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for a Language',
		},
		value: {
			$ref: '#/$defs/docLanguage',
		},
	},
	required: ['value'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default LanguageValueSchema
