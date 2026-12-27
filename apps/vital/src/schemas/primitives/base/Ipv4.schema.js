import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const Ipv4Schema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Ipv4`,
	title: 'Ipv4',
	description: 'Validates a random uuid string pattern',

	type: 'string',
	// FIXME: shape check only - not real validation
	pattern: '^(\\d{1,3}\\.){3}\\d{1,3}$',
})
export default Ipv4Schema
