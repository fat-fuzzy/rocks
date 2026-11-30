import {defineSchema} from '../index.js'

const FingerprintSchema = defineSchema({
	type: 'object',
	properties: {
		algorithm: {
			$ref: '#/definitions/hashAlgorithm',
		},
		value: {
			$ref: '#/definitions/hashValue',
		},
	},
	required: ['algorithm', 'value'],
	additionalProperties: false,
})

export default FingerprintSchema
