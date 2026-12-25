import {schemas} from '@fat-fuzzy/validation'

/**
 * Validation schema for Cookie Preferences.
 */
const schemaCookiePreferences = {
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/CookiePreferences',
	type: 'object',
	properties: {
		functional: {$ref: '#/$defs/checkbox'},
		legitimateInterest: {$ref: '#/$defs/checkbox'},
	},
	$defs: schemas.BaseSchema,
}

export default schemaCookiePreferences
