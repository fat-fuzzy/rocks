import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const EncodingSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Encoding`,
	description: 'Validates a hash value pattern',
	title: 'Encoding',
	type: 'string',
	enum: ['base64url', 'hex'],
})

export default EncodingSchema
