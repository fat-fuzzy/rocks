import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const SeedMetaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedMeta`,
	title: 'SeedMeta',
	type: 'object',
	properties: {
		id: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		group: {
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
		language: {
			$ref: `${SCHEMA_ROOT}/DocLanguage`,
		},
		content_type: {
			$ref: `${SCHEMA_ROOT}/DocContentType`,
		},
		blocks: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/SeedBlock`,
			},
		},
	},
	required: ['name', 'language', 'content_type'],
	additionalProperties: false,
})

export default SeedMetaSchema
