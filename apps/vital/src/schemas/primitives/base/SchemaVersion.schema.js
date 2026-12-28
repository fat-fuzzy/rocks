import {SCHEMA_ROOT, SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SchemaVersionSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SchemaVersion`,
	title: 'SchemaVersion',
	type: 'number',
	const: SCHEMA_VERSION,
})
export default SchemaVersionSchema
