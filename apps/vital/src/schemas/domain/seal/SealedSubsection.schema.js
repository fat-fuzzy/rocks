import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SealedSubsectionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedSubsection`,
	title: 'SealedSubsection',
	type: 'object',
	properties: {
		seal: {
			$ref: `${SCHEMA_ROOT}/Seal`,
		},
		//FIXME: digest ? payload ? something else ?
		payload: {
			$ref: `${SCHEMA_ROOT}/Subsection`,
		},
	},
	required: ['name', 'blocks'],
	additionalProperties: false,
})

export default SealedSubsectionSchema
