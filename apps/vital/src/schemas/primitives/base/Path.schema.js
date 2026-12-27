import {patterns} from '@fat-fuzzy/validation'

import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const {PATH_PATTERN} = patterns

const PathSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Path`,
	description: 'Validates file path pattern and allowed length',
	title: 'Path',

	type: 'string',
	allOf: [{pattern: PATH_PATTERN}, {minLength: 3}, {maxLength: 64}],
})

export default PathSchema
