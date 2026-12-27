import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const ResourceKindSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/ResourceKind`,
	title: 'ResourceKind',
	type: 'string',
	enum: [
		'app',
		'namespace',
		'doc',
		'section',
		'subsection',
		'block',
		'process',
		'timeline',
	], // 'task', ...
})

export default ResourceKindSchema
