import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
const SectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Section`,
	title: 'Section',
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
				$ref: `${SCHEMA_ROOT}/Subsection`,
			},
		},
	},
	required: ['id', 'name', 'rank', 'parentId'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Block: {$ref: `${SCHEMA_ROOT}/Block`},
		Prose: {$ref: `${SCHEMA_ROOT}/Prose`},
	},
})

export default SectionSchema
