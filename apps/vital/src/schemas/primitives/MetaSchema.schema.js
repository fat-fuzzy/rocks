import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const MetaSchemaSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/MetaSchema`,
	title: 'MetaSchema',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Meta schema for Primitives meta domain',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
	},
	required: ['schema_version'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
	},
})

export default MetaSchemaSchema
