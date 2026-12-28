import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const ContentTypeSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/ContentType`,
	description: 'Content types - used for app logic and display',
	title: 'ContentType',
	type: 'string',
	enum: ['section', 'block', 'seed', 'doc-root', 'preset'],
})

export default ContentTypeSchema
