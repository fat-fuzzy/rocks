import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from '../primitives/Base.schema.js'

const FrontmatterBaseSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FrontmatterBase`,
	title: 'FrontmatterBase',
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
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		languages: {
			type: 'array',
			uniqueItems: true,
			items: {
				$ref: '#/$defs/docLanguage',
			},
		},
		formats: {
			type: 'array',
			uniqueItems: true,
			items: {
				$ref: '#/$defs/slug',
			},
		},
		tags: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/TagGroup`,
			},
		},
		settings: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/TagGroup`,
			},
		},
	},
	required: ['schema_version', 'languages', 'formats'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default FrontmatterBaseSchema
