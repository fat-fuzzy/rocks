/************************************************************************************
 * This file contains JSON schema for form validation with Ajv
 *
 * AJV Doc on Combining Schemas: https://ajv.js.org/guide/combining-schemas.html
 ************************************************************************************/

import fatFuzzyIntl from '@fat-fuzzy/intl'
import {
	BOOLEAN_INPUT_PATTERN,
	PASSWORD_SPECIAL_CHARS,
	PASSWORD_DIGITS,
	PHONE,
	ROUTE_PATTERN,
	SLUG_PATTERN,
	USERNAME,
	UUID_PATTERN,
	PATH_PATTERN,
} from '../../utils/patterns.js'

const {L10nFormatter} = fatFuzzyIntl
const messages = new L10nFormatter('en')

export const SCHEMA_ROOT = 'https://fat-fuzzy.rocks/draft/2026-12/schema'
/**
 * Use this function to avoid collision of $ids in cases when a standalone schema is also used as a nested schema. Apply the function at nesting point, inside a parent schema's `$defs` declarations
 * @param {schema} schema
 * @returns schema stripped of $id & $schema properties
 */
// eslint-disable-next-line
const anonymousSchema = ({$id, $schema, ...rest}) => rest

/**
 * Common Schemas for form inputs.
 * Adjust as necessary for your form.
 * TODO: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html#implementing-input-validation
 */

// TODO: File inputs
// https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html#file-upload-validation

export const BaseSchema = {
	text: {
		allOf: [
			{
				type: 'string',
				minLength: 3,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MIN', 3),
			},
			{
				type: 'string',
				maxLength: 100,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MAX', 100),
			},
		],
	},
	uuid: {
		type: 'string',
		pattern: UUID_PATTERN,
		errorMessage: messages.getErrorMessage('FORMAT_PATTERN'),
	},
	readonly: {
		type: 'boolean',
	},
	date: {
		type: 'string',
		format: 'date',
	},
	date_time: {
		type: 'string',
		format: 'date-time',
	},
	username: {
		allOf: [
			{
				type: 'string',
				minLength: 3,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MIN', 3),
			},
			{
				type: 'string',
				maxLength: 1000,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MAX', 1000),
			},
			{
				type: 'string',
				pattern: USERNAME,
				errorMessage: messages.getErrorMessage('FORMAT_USERNAME'),
			},
		],
	},
	phone: {
		type: 'string',
		pattern: PHONE,
		errorMessage: messages.getErrorMessage('FORMAT_PHONE'),
	},
	// See: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html#email-address-validation
	email: {
		type: 'string',
		format: 'email',
		errorMessage: {
			format: messages.getErrorMessage('FORMAT_EMAIL'),
		},
	},
	password: {
		/**
		 *  WARNING: This validates a pattern, but it does not guarantee a password is secure:
		 * * this will not check against a list of common passwords: 'password123!!!' will pass
		 * * this will not check against a list of compromised passwords
		 * * To learn more: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
		 * * Recommended for users:
		 *   * Use a password manager to generate and store passwords
		 *   * Add a second factor of authentication (2FA)
		 * If you are handling sensitive data, usage of a trusted service that provides additional security measures is recommended.
		 * TODO: in backend
		 * - https://www.npmjs.com/package/@zxcvbn-ts/core
		 * - https://haveibeenpwned.com/API/v3#PwnedPasswords
		 */
		allOf: [
			{
				type: 'string',
				format: 'password',
				minLength: 12,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MIN', 12),
			},
			{
				type: 'string',
				format: 'password',
				maxLength: 1000,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MAX', 1000),
			},
			{
				type: 'string',
				format: 'password',
				pattern: PASSWORD_SPECIAL_CHARS,
				errorMessage: messages.getErrorMessage('FORMAT_PATTERN_MIN', 3),
			},
			{
				type: 'string',
				format: 'password',
				pattern: PASSWORD_DIGITS,
				errorMessage: messages.getErrorMessage(
					'FORMAT_PATTERN_MIN',
					3,
					'digit',
				),
			},
		],
	},
	confirm_password: {
		type: 'string',
		const: {$data: '1/password'},
		errorMessage: {
			const: messages.getErrorMessage('MATCH_PASSWORD'),
		},
	},
	postcode: {
		allOf: [
			{
				type: 'string',
				minLength: 5,
				errorMessage: messages.getErrorMessage('FORMAT_TEXT_MIN', 5),
			},
		],
	},
	textarea: {
		type: 'string',
		maxLength: 200,
		errorMessage: {
			maxLength: messages.getErrorMessage('FORMAT_TEXT_MAX', 200),
		},
	},
	checkbox: {
		type: 'string',
		pattern: BOOLEAN_INPUT_PATTERN,
		errorMessage: {
			minLength: messages.getErrorMessage('CHECKBOX_MIN', 1),
		},
	},
	radio: {
		type: 'string',
		pattern: BOOLEAN_INPUT_PATTERN,
		errorMessage: {
			minLength: messages.getErrorMessage('RADIO_PATTERN', 1),
		},
	},
	select: {type: 'string'},
	disabled_field: {type: 'string'},
	radio_group: {
		type: 'string',
		pattern: BOOLEAN_INPUT_PATTERN,
		errorMessage: {
			pattern: messages.getErrorMessage('RADIO_PATTERN', 200),
		},
	},
	checkbox_group: {
		type: 'string',
		pattern: BOOLEAN_INPUT_PATTERN,
		errorMessage: {
			pattern: messages.getErrorMessage('CHECKBOX_PATTERN', 200),
		},
	},
}

/**
 * Validation schema for the form: TestForm
 */
export const FormSchema = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Form`,
	type: 'object',
	additionalProperties: false,
	properties: {
		text: {$ref: '#/$defs/text'},
		username: {$ref: '#/$defs/username'},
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
		textarea: {$ref: '#/$defs/textarea'},
		checkbox: {$ref: '#/$defs/checkbox'},
		radio: {$ref: '#/$defs/radio'},
		select: {$ref: '#/$defs/select'},
		disabled_field: {$ref: '#/$defs/disabled_field'},
		radio_group: {$ref: '#/$defs/radio_group'},
		checkbox_group: {$ref: '#/$defs/checkbox_group'},
	},
	$defs: BaseSchema,
}

export const RouteParamSchema = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/RouteParam`,
	type: 'object',
	additionalProperties: false,
	required: ['name', 'type'],
	properties: {
		name: {
			type: 'string',
			minLength: 1,
			maxLength: 64,
			pattern: SLUG_PATTERN,
			description: "Valid route param name. eg. 'language'",
		},
		type: {
			type: 'string',
			oneOf: [
				{type: 'string', const: 'atomic'},
				{type: 'string', const: 'multiple'},
				{type: 'string', const: 'csv'},
			],
			description:
				'Defines whether URL param value is a single string or an array of strings',
		},
	},
}

export const RouteSchema = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Route`,
	type: 'object',
	description:
		"Valid [top+N]-level route id, e.g. '/doc/edit', with N between 1 and 3 (keeping it small)",
	additionalProperties: false,
	required: ['id', 'name', 'allowedParams'],
	properties: {
		id: {
			type: 'string',
			minLength: 1,
			maxLength: 260,
			pattern: PATH_PATTERN,
			description: "Valid route id, e.g. '/doc/edit'.",
		},
		name: {
			type: 'string',
			minLength: 1,
			maxLength: 64,
			pattern: SLUG_PATTERN,
			description:
				"Valid route name: the id stripped of the parent pathname: e.g 'edit' in '/doc/edit'",
		},
		allowedParams: {
			type: 'array',
			items: {$ref: '#/$defs/RouteParam'},
			description: 'Defines parameters allowed in search query',
		},
	},
	$defs: {
		RouteParam: anonymousSchema(RouteParamSchema),
	},
}

export const NamespaceSchema = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Namespace`,
	type: 'object',
	additionalProperties: false,
	required: ['namespace', 'route', 'children'],
	properties: {
		namespace: {
			type: 'string',
			minLength: 1,
			maxLength: 260,
			pattern: SLUG_PATTERN,
			description: "Valid top-level namespace id, e.g. 'doc'.",
		},
		route: {
			type: 'string',
			minLength: 1,
			maxLength: 260,
			pattern: ROUTE_PATTERN,
			description: "Valid top-level route id, e.g. '/doc'.",
		},
		theme: {
			type: 'string',
			minLength: 1,
			maxLength: 64,
			pattern: SLUG_PATTERN,
			description: 'Color theme for the namespace UI',
		},
		children: {
			type: 'array',
			description: 'Per-route configuration keyed by route name.',
			items: {$ref: '#/$defs/Route'},
		},
	},
	$defs: {
		Route: anonymousSchema(RouteSchema),
		RouteParam: anonymousSchema(RouteParamSchema),
	},
}
