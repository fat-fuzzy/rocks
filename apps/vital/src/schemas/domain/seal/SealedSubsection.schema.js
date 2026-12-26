import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import SealedBlockSchema from './SealedBlock.schema.js'

const SealedSubsectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SealedSubsection',
	type: 'object',
	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		blocks: {
			type: 'array',
			items: {
				$ref: '#/$defs/SealedBlock',
			},
		},
	},
	required: ['name', 'blocks'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		SealedBlock: anonymousSchema(SealedBlockSchema),
		Prose: {$ref: '#/$defs/SealedBlock/$defs/Prose'},
		Fingerprint: {$ref: '#/$defs/SealedBlock/$defs/Fingerprint'},
	},
})

export default SealedSubsectionSchema
