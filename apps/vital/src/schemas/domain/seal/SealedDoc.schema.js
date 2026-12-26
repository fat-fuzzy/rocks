import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const SealedDocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedDoc`,
	title: 'SealedDoc',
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
				$ref: `${SCHEMA_ROOT}/SealedSection`,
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
	},
})

export default SealedDocSchema
