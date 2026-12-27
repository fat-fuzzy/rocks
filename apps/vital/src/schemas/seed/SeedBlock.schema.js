import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const SeedBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedBlock`,
	title: 'SeedBlock',
	type: 'object',
	description:
		'Human-readable doc in markdown with front matter. Aim: to remain human-readable while seeding tiptap editors.',

	properties: {
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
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
	},
	required: ['name', 'content', 'parent', 'tags'],
	additionalProperties: false,
})

export default SeedBlockSchema
