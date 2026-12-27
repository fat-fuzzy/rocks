import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const EventTypeSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/EventType`,
	description: 'Process event type',
	title: 'EventType',
	type: 'string',
	enum: ['sent', 'response', 'no-response', 'interview'],
})

export default EventTypeSchema
