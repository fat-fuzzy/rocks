import {defineSchema, anonymousSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'
import SeedBlockSchema from './SeedBlock.schema.js'

const SeedMetaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SeedMeta',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		group: {
			$ref: '#/$defs/slug',
		},
		label: {
			$ref: '#/$defs/text',
		},
		title: {
			$ref: '#/$defs/text',
		},
		subtitle: {
			$ref: '#/$defs/text',
		},
		language: {
			$ref: '#/$defs/docLanguage',
		},
		content_type: {
			$ref: '#/$defs/docContentType',
		},
		blocks: {
			type: 'array',
			items: {
				$ref: '#/$defs/SeedBlock',
			},
		},
	},
	required: ['name', 'language', 'content_type'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		SeedBlock: anonymousSchema(SeedBlockSchema),
	},
})

export default SeedMetaSchema
