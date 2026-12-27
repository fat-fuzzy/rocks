import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'

import {defineSchema} from '../../index.js'

const SubsectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Subsection`,
	title: 'Subsection',
	type: 'object',
	description:
		'The second nesting level of a generic text document. Always nested inside a section.',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		content_type: {
			$ref: `${SCHEMA_ROOT}/DocContentType`,
			const: 'subsection',
		},
		id: {
			$ref: '#/$defs/resourceId',
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		// FIXME: use parent_id
		parent: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		blocks: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/Block`,
			},
		},
	},
	required: ['name', 'rank', 'parent', 'blocks'],
	additionalProperties: false,
	$defs: {
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Resource#/$defs/resourceId`,
		},
	},
})

export default SubsectionSchema
