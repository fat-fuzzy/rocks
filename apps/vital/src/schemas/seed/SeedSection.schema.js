import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const SeedSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedSection`,
	title: 'SeedSection',
	type: 'object',
	description:
		'Human-readable doc in markdown with front matter. Content is compatible with TipTap editors.',
	properties: {
		path: {
			$ref: `${SCHEMA_ROOT}/DocPath`,
		},
		meta: {
			$ref: `${SCHEMA_ROOT}/SeedMeta`,
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
	},
	required: ['path', 'meta', 'content'],
	additionalProperties: false,
})

export default SeedSectionSchema
