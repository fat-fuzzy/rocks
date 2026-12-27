import {patterns} from '@fat-fuzzy/validation'

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {LANGUAGE_PATTERN} = patterns

const DocLanguageSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/DocLanguage`,
	description: 'Validates language code pattern and allowed length',
	title: 'DocLanguage',
	oneOf: [
		{
			type: 'string',
			allOf: [{pattern: LANGUAGE_PATTERN}, {minLength: 2}, {maxLength: 2}],
		},
		{
			type: 'null',
		},
	],
})

export default DocLanguageSchema
