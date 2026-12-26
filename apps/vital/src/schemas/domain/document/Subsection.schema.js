import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

const SubsectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Subsection`,
	title: 'Subsection',
	type: 'object',
	properties: {
		name: {
			$ref: '#/$defs/slug',
		},
		parent: {
			$ref: '#/$defs/slug',
		},
		rank: {
			$ref: '#/$defs/rank',
		},
		blocks: {
			type: 'array',
			items: {
				$ref: `${SCHEMA_ROOT}/Block`,
			},
		},
	},
	required: ['name', 'rank', 'parent', 'blocks'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Prose: {$ref: `${SCHEMA_ROOT}/Prose`},
	},
})

export default SubsectionSchema
