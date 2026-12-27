import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SlugValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SlugValue`,
	title: 'SlugValue',
	type: 'object',
	description: 'Validation schema for a Slug',
	properties: {
		value: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
	},
	required: ['value'],
	additionalProperties: false,
})

export default SlugValueSchema
