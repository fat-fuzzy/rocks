import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const TagGroupSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/TagGroup`,
	title: 'TagGroup',
	type: 'object',
	properties: {
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		title: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		type: {
			description:
				'Use to enforce a single tag choice. If absent, tags can be multiple choice.',
			type: 'string',
			pattern: 'radio',
		},
		items: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/Tag`,
			},
		},
	},
	required: ['name', 'title', 'items'],
	additionalProperties: false,
})

export default TagGroupSchema
