import {defineSchema, anonymousSchema} from '../../index.js'

import SealedSubsectionSchema from './SealedSubsection.schema.js'
import BaseSchema from '../../primitives/Base.schema.js'
import ProseSchema from '../../primitives/Prose.schema.js'
import FingerprintSchema from '../../primitives/Fingerprint.schema.js'

const SealedSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SealedSection',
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
			$ref: '#/$defs/Prose',
		},
		fingerprint: {
			$ref: '#/$defs/Fingerprint',
		},
		subsections: {
			type: 'array',
			items: {
				$ref: '#/$defs/SealedSubsection',
			},
		},
	},
	required: ['name', 'title', 'subsections'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Prose: anonymousSchema(ProseSchema),
		Fingerprint: anonymousSchema(FingerprintSchema),
		SealedSubsection: anonymousSchema(SealedSubsectionSchema),
		SealedBlock: {
			$ref: '#/$defs/SealedSubsection/$defs/SealedBlock',
		},
	},
})

export default SealedSectionSchema
