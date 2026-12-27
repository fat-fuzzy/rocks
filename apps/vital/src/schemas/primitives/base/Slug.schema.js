import {patterns} from '@fat-fuzzy/validation'

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {SLUG_PATTERN} = patterns

const SlugSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Slug`,
	description: 'Validates slug pattern and allowed length',
	title: 'Slug',
	type: 'string',
	allOf: [{pattern: SLUG_PATTERN}, {minLength: 2}, {maxLength: 64}],
})
export default SlugSchema
