import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const HashAlgorithmSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/HashAlgorithm`,
	title: 'HashAlgorithm',
	description: 'Hash algorithm code',
	type: 'string',
	enum: ['sha256'],
})

export default HashAlgorithmSchema
