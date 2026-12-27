import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const RankSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Rank`,
	description: 'Validates rank type and allowed length',
	title: 'Rank',
	type: 'integer',
	allOf: [
		{minimum: 1},
		{maximum: 500}, // adjust as necessary
	],
})

export default RankSchema
