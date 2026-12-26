import {defineSchema, anonymousSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'
import SeedMetaSchema from './SeedMeta.schema.js'
import DocPathSchema from '../primitives/DocPath.schema.js'
import ProseSchema from '../primitives/Prose.schema.js'

const SeedSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SeedSection',
	type: 'object',
	description:
		'Human-readable doc in markdown with front matter. Aim: to remain human-readable while seeding tiptap editors.',
	properties: {
		path: {
			$ref: '#/$defs/DocPath',
		},
		meta: {
			$ref: '#/$defs/SeedMeta',
		},
		content: {
			$ref: '#/$defs/Prose',
		},
	},
	required: ['path', 'meta', 'content'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		DocPath: anonymousSchema(DocPathSchema),
		Prose: anonymousSchema(ProseSchema),
		SeedMeta: anonymousSchema(SeedMetaSchema),
		SeedBlock: {$ref: '#/$defs/SeedMeta/$defs/SeedBlock'},
	},
})

export default SeedSectionSchema
