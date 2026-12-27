import {patterns} from '@fat-fuzzy/validation'

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {ENCODING_BASE64_URL_PATTERN, ENCODING_HEX_PATTERN} = patterns

const FingerprintSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Fingerprint`,
	title: 'Fingerprint',
	description:
		'A Fingerprint is the result of the algorithm function applied to a (high entropy) payload that is then encoded into a string digest. The digest can be used to detect changes in the payload (different digest => different payload)',
	type: 'object',
	properties: {
		algorithm: {
			$ref: `${SCHEMA_ROOT}/HashAlgorithm`,
		},
		encoding: {
			$ref: `${SCHEMA_ROOT}/Encoding`,
		},
		digest: {
			type: 'string',
		},
	},
	required: ['algorithm', 'encoding', 'digest'],
	allOf: [
		{
			if: {
				properties: {
					encoding: {const: 'base64url'},
				},
				required: ['encoding'],
			},
			then: {
				properties: {
					digest: {
						type: 'string',
						pattern: ENCODING_BASE64_URL_PATTERN,
					},
				},
			},
		},
		{
			if: {
				properties: {
					encoding: {const: 'hex'},
				},
				required: ['encoding'],
			},
			then: {
				properties: {
					digest: {
						type: 'string',
						pattern: ENCODING_HEX_PATTERN,
					},
				},
			},
		},
	],
	additionalProperties: false,
})

export default FingerprintSchema
