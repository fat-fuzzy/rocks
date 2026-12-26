import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

import BaseSchema from './Base.schema.js'

const TagSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Tag`,
	title: 'Tag',
	$ref: '#/$defs/slug',
	$defs: {
		...BaseSchema,
	},
})

export default TagSchema
