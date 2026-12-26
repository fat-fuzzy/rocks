import {defineSchema} from '../index.js'

const ProseSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Prose',
	type: 'object',
	properties: {
		html: {type: 'string'},
		json: {type: 'object'},
	},
	required: ['html', 'json'],
	additionalProperties: false,
})

export default ProseSchema
