import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const DocMetaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DocMeta`,
	title: 'DocMeta',
	type: 'object',
	properties: {
		content_type: {
			$ref: `${SCHEMA_ROOT}/DocContentType`,
		},
		id: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		group: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		language: {
			$ref: `${SCHEMA_ROOT}/DocLanguage`,
		},
		format: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		label: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		title: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		subtitle: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		tags: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
			},
		},
	},
	required: ['id', 'name', 'content_type'],
	additionalProperties: false,
})

export default DocMetaSchema
