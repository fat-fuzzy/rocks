import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FrontmatterBaseSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FrontmatterBase`,
	title: 'FrontmatterBase',
	type: 'object',
	description:
		'Metadata that defines the base settings available for Docs that affect doc structure and available UI controls',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		seed_type: {
			$ref: `${SCHEMA_ROOT}/SeedType`,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		languages: {
			type: 'array',
			uniqueItems: true,
			items: {
				$ref: `${SCHEMA_ROOT}/DocLanguage`,
			},
		},
		formats: {
			type: 'array',
			uniqueItems: true,
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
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
})

export default FrontmatterBaseSchema
