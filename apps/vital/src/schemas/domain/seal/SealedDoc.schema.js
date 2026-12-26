import {SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import SealedSectionSchema from './SealedSection.schema.js'

const SealedDocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SealedDoc',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Reference to sealed content body',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		date_sealed: {
			$ref: '#/$defs/dateString',
		},
		language: {
			$ref: '#/$defs/docLanguage',
		},
		format: {
			$ref: '#/$defs/slug',
		},
		sections: {
			type: 'array',
			items: {
				$ref: '#/$defs/SealedSection',
			},
		},
	},
	required: [
		'schema_version',
		'id',
		'name',
		'date_sealed',
		'language',
		'format',
		'sections',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		SealedSection: anonymousSchema(SealedSectionSchema),
		Prose: {$ref: '#/$defs/SealedSection/$defs/Prose'},
		SealedSubsection: {$ref: '#/$defs/SealedSection/$defs/SealedSubsection'},
		SealedBlock: {
			$ref: '#/$defs/SealedSection/$defs/SealedSubsection/$defs/SealedBlock',
		},
		Fingerprint: {$ref: '#/$defs/SealedSection/$defs/Fingerprint'},
	},
})

export default SealedDocSchema
