import fatFuzzyIntl from '@fat-fuzzy/intl'
import {schemas} from '@fat-fuzzy/validation'

export const {BaseSchema, SCHEMA_ROOT} = schemas

const {L10nFormatter} = fatFuzzyIntl
const messages = new L10nFormatter('en')

const schemaSignUp = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SignUp`,
	description: 'Validation schema for SignUp sample form (client side only)',
	type: 'object',
	properties: {
		username: {$ref: '#/$defs/username'},
		email: {$ref: '#/$defs/email'},
		password: {$ref: '#/$defs/password'},
		confirm_password: {
			type: 'string',
			const: {$data: '1/password'},
			errorMessage: {
				const: messages.getErrorMessage('MATCH_PASSWORD'),
			},
		},
	},
	required: ['username', 'email', 'password'],
	$defs: BaseSchema,
}

export default schemaSignUp
