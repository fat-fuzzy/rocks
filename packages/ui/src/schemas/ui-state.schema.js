import {schemas} from '@fat-fuzzy/validation'

export const {BaseSchema, SCHEMA_ROOT} = schemas

const schemaUiState = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/UiState`,
	description: 'Validation schema for UI states.',
	type: 'object',
	properties: {
		formId: {$ref: '#/$defs/text'},
		state: {$ref: '#/$defs/text'},
	},
	required: ['formId', 'state'],
	$defs: BaseSchema,
}

export default schemaUiState
