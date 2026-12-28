import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const PathWrapperSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/PathWrapper`,
	title: 'PathWrapper',
	type: 'object',
	description: 'Validation schema for a Path',
	properties: {
		value: {
			$ref: `${SCHEMA_ROOT}/Path`,
		},
	},
	required: ['value'],
	additionalProperties: false,
})

export default PathWrapperSchema
