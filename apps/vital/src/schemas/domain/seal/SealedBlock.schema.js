import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const SealedBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedBlock`,
	title: 'SealedBlock',
	type: 'object',
	properties: {
		source_block_id: {
			$ref: '#/$defs/uuid',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		fingerprint: {
			$ref: `${SCHEMA_ROOT}/Fingerprint`,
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
	},
})

export default SealedBlockSchema
