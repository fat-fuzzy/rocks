import fatFuzzyIntl from '@fat-fuzzy/intl'

const {L10nFormatter} = fatFuzzyIntl
const messages = new L10nFormatter('en')

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const TextSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Text`,
	description: 'Validates slug pattern and allowed length',
	title: 'Text',
	type: 'string',
	allOf: [
		{
			minLength: 3,
			errorMessage: messages.getErrorMessage('FORMAT_TEXT_MIN', 3),
		},
		{
			maxLength: 100,
			errorMessage: messages.getErrorMessage('FORMAT_TEXT_MAX', 100),
		},
	],
})
export default TextSchema
