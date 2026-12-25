import {schemas} from '@fat-fuzzy/validation'
/**
 * Validation schema for UI states.
 */
const schemaUiState = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/UiState',
	type: 'object',
	properties: {
		formId: {$ref: '#/$defs/text'},
		state: {$ref: '#/$defs/text'},
	},
	required: ['formId', 'state'],
	$defs: schemas.BaseSchema,
}

export default schemaUiState
