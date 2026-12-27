import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SeedTypeSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SeedType`,
	description: 'Process event type',
	title: 'SeedType',
	type: 'string',
	enum: ['base', 'structure', 'root'],
})

export default SeedTypeSchema
