import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import ProseSchema from '../../primitives/Prose.schema.js'

import SubsectionSchema from './Subsection.schema.js'

const SectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Section',
	type: 'object',
	properties: {
		content_type: {
			$ref: '#/$defs/docContentType', // generated at OPFS write
		},
		id: {
			$ref: '#/$defs/uuid', // generated at OPFS write
		},
		name: {
			$ref: '#/$defs/slug',
		},
		title: {
			$ref: '#/$defs/text',
		},
		subtitle: {
			$ref: '#/$defs/text',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		parentId: {
			$ref: '#/$defs/uuid',
		},
		content: {
			$ref: '#/$defs/Prose',
		},
		tags: {
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
		subsections: {
			type: 'array',
			items: {
				$ref: '#/$defs/Subsection',
			},
		},
	},
	required: ['id', 'name', 'rank', 'parentId'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Prose: anonymousSchema(ProseSchema),
		Subsection: anonymousSchema(SubsectionSchema),
		Block: {$ref: '#/$defs/Subsection/$defs/Block'},
	},
})

export default SectionSchema
