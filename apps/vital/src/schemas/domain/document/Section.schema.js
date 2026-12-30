import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Section`,
	title: 'Section',
	type: 'object',
	description: 'The first nesting level of a generic text document',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
		},
		content_type: {
			$ref: `${SCHEMA_ROOT}/ContentType`,
		},
		id: {
			$ref: '#/$defs/resourceId',
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		title: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		subtitle: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		parentId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		tags: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
			},
		},
		subsections: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Subsection`,
			},
		},
	},
	required: ['id', 'name', 'rank', 'parentId'],
	additionalProperties: false,
	$defs: {
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Resource#/$defs/resourceId`,
		},
	},
})

export default SectionSchema
