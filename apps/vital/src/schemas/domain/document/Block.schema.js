import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const BlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Block`,
	title: 'Block',
	type: 'object',
	description: `The third and last nesting level of a generic text document. Always nested inside a subsection. If the subsection's name is the same as the parent section's name: the block is displayed as a sibling of other subsections in the UI.`,
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		content_type: {
			$ref: `${SCHEMA_ROOT}/DocContentType`,
			const: 'block',
		},
		id: {
			$ref: '#/$defs/resourceId',
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		group: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		tags: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
			},
		},
		// FIXME: parent_id
		parentId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
	},
	required: ['id', 'name', 'rank', 'content', 'parentId', 'tags'],
	additionalProperties: false,
	$defs: {
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Resource#/$defs/resourceId`,
		},
	},
})

export default BlockSchema
