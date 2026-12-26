import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import ProseSchema from '../../primitives/Prose.schema.js'
import FingerprintSchema from '../../primitives/Fingerprint.schema.js'

const SealedBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SealedBlock',
	type: 'object',
	properties: {
		source_block_id: {
			$ref: '#/$defs/uuid',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		content: {
			$ref: '#/$defs/Prose',
		},
		fingerprint: {
			$ref: '#/$defs/Fingerprint',
		},
	},
	required: [
		'source_block_id',
		'revision_id',
		'name',
		'content',
		'fingerprint',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Prose: anonymousSchema(ProseSchema),
		Fingerprint: anonymousSchema(FingerprintSchema),
	},
})

export default SealedBlockSchema
