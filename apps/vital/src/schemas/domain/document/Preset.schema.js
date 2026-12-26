import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const PresetSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Preset`,
	title: 'Preset',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Domain definitions of Preset data',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		name: {
			$ref: '#/$defs/slug',
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		query: {
			$ref: '#/$defs/query',
		},
		locked: {
			type: 'boolean',
		},
	},
	required: ['id', 'name', 'query'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default PresetSchema
