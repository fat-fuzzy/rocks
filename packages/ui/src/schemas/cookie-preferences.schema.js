import {schemas} from '@fat-fuzzy/validation'

export const {BaseSchema, SCHEMA_ROOT} = schemas

const schemaCookiePreferences = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/CookiePreferences`,
	description: 'Validation schema for Cookie Preferences',
	type: 'object',
	properties: {
		functional: {$ref: '#/$defs/checkbox'},
		legitimateInterest: {$ref: '#/$defs/checkbox'},
	},
	$defs: BaseSchema,
}

export default schemaCookiePreferences
