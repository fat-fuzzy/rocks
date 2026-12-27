import {patterns} from '@fat-fuzzy/validation'
import fatFuzzyIntl from '@fat-fuzzy/intl'

const {L10nFormatter} = fatFuzzyIntl
const messages = new L10nFormatter('en')

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {UUID_PATTERN} = patterns

const UuidSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Uuid`,
	title: 'Uuid',
	description: 'Validates a random uuid string pattern',
	type: 'string',
	allOf: [
		{pattern: UUID_PATTERN},
		{errorMessage: messages.getErrorMessage('FORMAT_PATTERN')},
	],
})
export default UuidSchema
