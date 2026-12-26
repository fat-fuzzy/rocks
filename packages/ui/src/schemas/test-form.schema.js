import fatFuzzyIntl from '@fat-fuzzy/intl'
import {schemas} from '@fat-fuzzy/validation'

export const {BaseSchema, SCHEMA_ROOT} = schemas

const {L10nFormatter} = fatFuzzyIntl
const messages = new L10nFormatter('en')

const schemaTestForm = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/TestForm`,
	description: 'Validation schema for the form: TestForm',
	type: 'object',
	properties: {
		name: {$ref: '#/$defs/text'},
		phone: {$ref: '#/$defs/phone'},
		email: {$ref: '#/$defs/email'},
		password: {$ref: '#/$defs/password'},
		confirm_password: {
			type: 'string',
			const: {$data: '1/password'},
			errorMessage: {
				const: messages.getErrorMessage('MATCH_PASSWORD'),
			},
		},
		postcode: {$ref: '#/$defs/postcode'},
		description: {$ref: '#/$defs/textarea'},
		checkbox: {$ref: '#/$defs/checkbox'},
		select: {$ref: '#/$defs/select'},
		disabled_field: {$ref: '#/$defs/disabled_field'},
		radio_group: {$ref: '#/$defs/radio_group'},
		checkbox_group: {$ref: '#/$defs/checkbox_group'},
	},
	required: ['name', 'email', 'password'],
	$defs: BaseSchema,
}

export default schemaTestForm
