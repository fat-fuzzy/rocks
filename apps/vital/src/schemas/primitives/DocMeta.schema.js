import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const DocMetaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DocMeta`,
	title: 'DocMeta',
	type: 'object',
	properties: {
		label: {
			$ref: '#/$defs/text',
		},
		language: {
			$ref: '#/$defs/docLanguage',
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		group: {
			$ref: '#/$defs/slug',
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
		format: {
			$ref: '#/$defs/slug',
		},
		content_type: {
			$ref: '#/$defs/docContentType',
		},
		tags: {
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
	},
	required: ['id', 'name', 'content_type'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default DocMetaSchema
