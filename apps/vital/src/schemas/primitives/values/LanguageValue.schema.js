import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const LanguageValueSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/LanguageValue`,
	title: 'LanguageValue',
	type: 'object',
	description: 'Validation schema for a Language',
	properties: {
		value: {
			$ref: `${SCHEMA_ROOT}/DocLanguage`,
		},
	},
	required: ['value'],
	additionalProperties: false,
})

export default LanguageValueSchema
