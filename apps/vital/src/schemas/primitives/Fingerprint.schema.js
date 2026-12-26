import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const FingerprintSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Fingerprint`,
	title: 'Fingerprint',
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
