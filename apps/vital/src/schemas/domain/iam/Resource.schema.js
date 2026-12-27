import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const ResourceSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Resource`,
	title: 'Resource',
	type: 'object',
	properties: {
		id: {
			$ref: '#/$defs/resourceId',
		},
		resource_kind: {
			$ref: `${SCHEMA_ROOT}/ResourceKind`,
		},
		date_created: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		date_updated: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		updated_by: {
			$ref: '#/$defs/principalId',
		},
	},
	required: ['id', 'kind', 'date_created'],
	if: {
		properties: {
			date_updated: {
				$ref: `${SCHEMA_ROOT}/DateString`,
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
	additionalProperties: false,
	$defs: {
		resourceId: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		principalId: {
			$ref: `${SCHEMA_ROOT}/Principal#/$defs/principalId`,
		},
	},
})

export default ResourceSchema
