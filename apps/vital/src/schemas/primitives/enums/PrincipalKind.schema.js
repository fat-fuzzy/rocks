import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const PrincipalKindSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/PrincipalKind`,
	title: 'PrincipalKind',
	type: 'string',
	enum: ['human'], // 'service', 'group', 'bot', ...
})

export default PrincipalKindSchema
