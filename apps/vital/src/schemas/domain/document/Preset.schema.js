import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const PresetSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Preset`,
	title: 'Preset',
	type: 'object',
	description: 'Domain definitions of Preset data',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		content_type: {
			$ref: `${SCHEMA_ROOT}/DocContentType`,
			const: 'preset',
		},
		id: {
			$ref: '#/$defs/resourceId',
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		query: {
			$ref: `${SCHEMA_ROOT}/Query`,
		},
		locked: {
			type: 'boolean',
		},
	},
	required: ['id', 'name', 'query'],
	additionalProperties: false,
	$defs: {
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Resource#/$defs/resourceId`,
		},
	},
})

export default PresetSchema
