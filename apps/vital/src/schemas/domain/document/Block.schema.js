import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const BlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Block`,
	title: 'Block',
	type: 'object',
	properties: {
		content_type: {
			$ref: '#/$defs/docContentType', // generated at OPFS write
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		group: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		tags: {
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
		parentId: {
			$ref: '#/$defs/uuid',
		},
	},
	required: [
		'id',
		'name',
		'rank',
		'content',
		'content_type',
		'parentId',
		'tags',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default BlockSchema
