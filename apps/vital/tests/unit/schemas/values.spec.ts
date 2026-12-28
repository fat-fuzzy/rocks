import {describe, test, expect} from 'vitest'

import * as validators from '#lib/generated/ajv/validation/validate.ajv.mjs'

describe('Base values schema definitions', () => {
	test('Detect unanchored injection attempts', () => {
		expect(
			validators.LanguageWrapperValidationFunction('en_javascript:alert(1)EN'),
		).toBe(false)

		expect(
			validators.PathWrapperValidationFunction('javascript:malicious-script'),
		).toBe(false)

		expect(validators.SlugWrapperValidationFunction('file:not-a-slug')).toBe(
			false,
		)

		expect(
			validators.DateStringWrapperValidationFunction('malformed-2024-01-01-{}'),
		).toBe(false)
	})
})
