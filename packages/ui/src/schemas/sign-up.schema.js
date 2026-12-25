import fatFuzzyIntl from '@fat-fuzzy/intl'
import {schemas} from '@fat-fuzzy/validation'

const {L10nFormatter} = fatFuzzyIntl
const messages = new L10nFormatter('en')
/**
 * Validation schema for the form: SignUpSchema
 */
const schemaSignUp = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/SignUp',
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
	$defs: schemas.BaseSchema,
}

export default schemaSignUp
