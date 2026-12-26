import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const SealedSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedSection`,
	title: 'SealedSection',
	type: 'object',
	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		title: {
			$ref: '#/$defs/text',
		},
		subtitle: {
			$ref: '#/$defs/text',
		},
		source_section_id: {
			$ref: '#/$defs/uuid',
		},
		content: {
			$ref: `${SCHEMA_ROOT}/Prose`,
		},
		fingerprint: {
			$ref: `${SCHEMA_ROOT}/Fingerprint`,
		},
		subsections: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/SealedSubsection`,
			},
		},
	},
	required: ['name', 'title'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default SealedSectionSchema
