import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const SealedSubsectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedSubsection`,
	title: 'SealedSubsection',
	type: 'object',
	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		blocks: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/SealedBlock`,
			},
		},
	},
	required: ['name', 'blocks'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SealedSubsectionSchema
