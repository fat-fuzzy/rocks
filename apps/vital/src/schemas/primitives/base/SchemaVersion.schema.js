import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SchemaVersionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SchemaVersion`,
	title: 'SchemaVersion',
	type: 'number',
})
export default SchemaVersionSchema
