import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const TimelineSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Timeline`,
	title: 'Timeline',
	type: 'object',
	description: 'Timeline for an organizational process',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/timelineId',
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		title: {
			$ref: `${SCHEMA_ROOT}/Text`,
		},
		date_created: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_updated: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_archived: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		events: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				anyOf: [
					{
						$ref: `${SCHEMA_ROOT}/ExternalEvent`,
					},
					{
						$ref: `${SCHEMA_ROOT}/InternalEvent`,
					},
				],
			},
		},
		seals: {
			type: 'array',
			uniqueItems: true,
			default: [],
			items: {
				$ref: `${SCHEMA_ROOT}/SealedDoc`,
			},
		},
	},
	required: ['schema_version', 'id', 'date_created'],
	additionalProperties: false,
	$defs: {
		timelineId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default TimelineSchema
