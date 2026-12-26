import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'

import PrincipalSchema from './Principal.schema.js'

const ResourceSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Resource',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/resourceId',
		},
		kind: {
			$ref: '#/$defs/resourceKind',
		},
		date_created: {
			$ref: '#/$defs/dateString',
		},
		date_updated: {
			$ref: '#/$defs/dateString',
		},
		updated_by: {
			$ref: '#/$defs/principalId',
		},
	},
	required: ['id', 'kind', 'date_created'],
	if: {
		type: 'object',
		properties: {
			date_updated: {
				$ref: '#/$defs/dateString',
			},
		},
		required: ['date_updated'],
	},
	then: {
		properties: {
			updated_by: {
				$ref: '#/$defs/principalId',
			},
		},
		required: ['updated_by'],
	},
	unevaluatedProperties: false,
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		resourceId: {$ref: '#/$defs/uuid'},
		Principal: anonymousSchema(PrincipalSchema),
		principalId: {$ref: '#/$defs/Principal/$defs/principalId'},
	},
})

export default ResourceSchema
