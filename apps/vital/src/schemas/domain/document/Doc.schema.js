import {SCHEMA_VERSION} from '../../../config/setup.js'

import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import DocPathSchema from '../../primitives/DocPath.schema.js'
import DocMetaSchema from '../../primitives/DocMeta.schema.js'

import SectionSchema from './Section.schema.js'

const DocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Doc',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Domain definitions of Doc data',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/uuid', // FIXME: resourceId
		},
		meta: {
			$ref: '#/$defs/DocMeta',
		},
		path: {
			$ref: '#/$defs/DocPath',
		},
		sections: {
			type: 'array',
			items: {
				$ref: '#/$defs/Section',
			},
		},
	},
	required: ['schema_version', 'id', 'meta', 'path', 'sections'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		DocMeta: anonymousSchema(DocMetaSchema),
		DocPath: anonymousSchema(DocPathSchema),
		Section: anonymousSchema(SectionSchema),
		Prose: {$ref: '#/$defs/Section/$defs/Prose'},
		Subsection: {$ref: '#/$defs/Section/$defs/Subsection'},
		Block: {$ref: '#/$defs/Section/$defs/Subsection/$defs/Block'},
	},
})

export default DocSchema
