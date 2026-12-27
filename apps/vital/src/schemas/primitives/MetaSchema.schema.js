import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const MetaSchemaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/MetaSchema`,
	title: 'MetaSchema',
	type: 'object',
	description: 'Meta schema for Primitives meta domain',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
	},
	required: ['schema_version'],
	additionalProperties: false,
})

export default MetaSchemaSchema
