import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema, anonymousSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'
import DocPathSchema from '../primitives/DocPath.schema.js'
import TagGroupSchema from '../primitives/TagGroup.schema.js'

const FrontmatterBaseSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/FrontmatterBase',
	type: 'object',
	description:
		'Metadata that defines the base settings available for Docs that affect doc structure and available UI controls',
	properties: {
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		seed_type: {
			$ref: '#/$defs/seedType',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		path: {
			$ref: '#/$defs/DocPath',
		},
		languages: {
			type: 'array',
			items: {
				$ref: '#/$defs/docLanguage',
			},
		},
		formats: {
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
		tags: {
			type: 'array',
			items: {
				$ref: '#/$defs/TagGroup',
			},
		},
		settings: {
			type: 'array',
			items: {
				$ref: '#/$defs/TagGroup',
			},
		},
	},
	required: ['schema_version', 'languages', 'formats', 'tags', 'settings'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		DocPath: anonymousSchema(DocPathSchema),
		TagGroup: anonymousSchema(TagGroupSchema),
	},
})

export default FrontmatterBaseSchema
