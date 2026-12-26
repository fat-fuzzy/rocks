import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const SeedMetaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedMeta`,
	title: 'SeedMeta',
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
				$ref: `${SCHEMA_ROOT}/SeedBlock`,
			},
		},
	},
	required: ['name', 'language', 'content_type'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SeedMetaSchema
