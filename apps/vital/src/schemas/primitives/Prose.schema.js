import {SCHEMA_ROOT} from '../../config/setup.js'
import {defineSchema} from '../index.js'

const ProseSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Prose`,
	title: 'Prose',
	type: 'object',
	properties: {
		html: {type: 'string'},
		json: {type: 'object'},
	},
	required: ['html', 'json'],
	additionalProperties: false,
})

export default ProseSchema
