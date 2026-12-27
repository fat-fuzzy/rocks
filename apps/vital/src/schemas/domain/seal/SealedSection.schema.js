import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SealedSectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedSection`,
	title: 'SealedSection',
	type: 'object',
	properties: {
		seal: {
			$ref: `${SCHEMA_ROOT}/Seal`,
		},
		//FIXME: digest ? payload ? something else ?
		payload: {
			$ref: `${SCHEMA_ROOT}/Section`,
		},
	},
	additionalProperties: false,
})

export default SealedSectionSchema
