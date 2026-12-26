import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const SeedSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedSection`,
	title: 'SeedSection',
	type: 'object',
	description:
		'Human-readable doc in markdown with front matter. Aim: to remain human-readable while seeding tiptap editors.',
	properties: {
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		meta: {
			$ref: `${SCHEMA_ROOT}/SeedMeta`,
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
	},
	required: ['path', 'meta', 'content'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SeedSectionSchema
