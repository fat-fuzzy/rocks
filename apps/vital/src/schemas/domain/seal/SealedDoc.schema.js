import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SealedDocSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedDoc`,
	title: 'SealedDoc',
	type: 'object',
	properties: {
		seal: {
			$ref: `${SCHEMA_ROOT}/Seal`,
		},
		//FIXME: digest ? payload ? something else ?
		payload: {
			$ref: `${SCHEMA_ROOT}/Doc`,
		},
	},
	additionalProperties: false,
})

export default SealedDocSchema
