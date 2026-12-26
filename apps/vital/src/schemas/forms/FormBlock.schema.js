import {SCHEMA_VERSION} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import FormBaseSchema from '../primitives/FormBase.schema.js'

const FormBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/FormBlock',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Validation schema for Block create/update form',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		parent: {
			$ref: '#/$defs/slug',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		title: {
			$ref: '#/$defs/title',
		},
		group: {
			type: 'string',
			maxLength: 64,
		},
		subsections: {
			type: 'string',
			maxLength: 64,
		},
		tags: {
			type: 'array',
			items: {
				$ref: '#/$defs/slug',
			},
		},
	},
	required: ['parent', 'name', 'rank'],
	// additionalProperties: false, FIXME: tag groups generate additional properties per group (guard: Block will be checked on save)
	$defs: {
		...FormBaseSchema,
	},
})

export default FormBlockSchema
