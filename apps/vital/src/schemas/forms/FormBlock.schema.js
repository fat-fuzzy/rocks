import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const FormBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FormBlock`,
	title: 'FormBlock',
	type: 'object',
	description: 'Validation schema for Block create/update form',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		parent: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		rank: {
			$ref: `${SCHEMA_ROOT}/Rank`,
		},
		title: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		group: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		tags: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/Slug`,
			},
		},
	},
	required: ['parent', 'name', 'rank'],
})

export default FormBlockSchema
