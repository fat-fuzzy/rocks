import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const TlpSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Tlp`,
	title: 'Tlp',
	description:
		'Traffic Light Protocol-based sensitivity for document classification & handling',
	type: 'string',
	enum: ['RED', 'AMBER', 'GREEN', 'CLEAR'],
})

export default TlpSchema
