import {schemas} from '@fat-fuzzy/validation'

export const {SCHEMA_ROOT} = schemas
/**
 *
 */
export default {
	validation: {
		// where the consumer's JSON Schema files live
		schemasDir: 'src/schemas',

		// where generated files are written
		outDir: 'src/lib/generated/ajv/validation',

		// per-schema: 'extend' merges with built-in, 'replace' fully substitutes it
		// key = built-in schema name, value = { file, exportName, $id, mode }
		schemas: {
			SignUp: {
				file: 'sign-up.schema.js',
				exportName: 'SignUpValidationFunction',
				$id: `${SCHEMA_ROOT}/SignUp`,
			},
			CookiePreferences: {
				file: 'cookie-preferences.schema.js',
				exportName: 'CookiePreferencesValidationFunction',
				$id: `${SCHEMA_ROOT}/CookiePreferences`,
			},
			TestForm: {
				file: 'test-form.schema.js',
				exportName: 'TestFormValidationFunction',
				$id: `${SCHEMA_ROOT}/TestForm`,
			},
		},
	},
}
