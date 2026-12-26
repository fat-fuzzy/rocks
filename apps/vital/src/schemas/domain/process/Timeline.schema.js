import {SCHEMA_VERSION, SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

// sketch only: names of $refs are guesses, check them against your primitives
const TimelineSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Timeline`,
	title: 'Timeline',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Timeline for an organizational process',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		id: {
			$ref: '#/$defs/uuid',
		},
		name: {
			$ref: '#/$defs/slug',
		},
		title: {
			$ref: '#/$defs/title',
		},
		date_created: {
			$ref: '#/$defs/dateString',
		},
		date_updated: {
			$ref: '#/$defs/dateString',
		},
		date_archived: {
			$ref: '#/$defs/dateString',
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
		preset_id: {
			$ref: '#/$defs/uuid',
		},
	},
	required: ['schema_version', 'id', 'date_created'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default TimelineSchema
