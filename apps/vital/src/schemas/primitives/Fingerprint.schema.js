import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const FingerprintSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Fingerprint',
	type: 'object',
	properties: {
		algorithm: {
			$ref: '#/$defs/hashAlgorithm',
		},
		value: {
			$ref: '#/$defs/hashValue',
		},
	},
	required: ['algorithm', 'value'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default FingerprintSchema
