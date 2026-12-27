import {SCHEMA_ROOT, SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SealSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/Seal`,
	title: 'Seal',
	type: 'object',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
		},
		seal_id: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		source_id: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		revision_id: {
			$ref: `${SCHEMA_ROOT}/Uuid`,
		},
		name: {
			$ref: `${SCHEMA_ROOT}/Slug`,
		},
		date_sealed: {
			$ref: `${SCHEMA_ROOT}/DateString`,
		},
		canonicalization: {
			description: 'Convert the payload to a raw byte string',
			const: 'jcs',
		},
		fingerprint: {
			description:
				'fingerprint = [algorithm function] over canonicalized seal object = all required properties minus fingerprint',
			$ref: `${SCHEMA_ROOT}/Fingerprint`,
		},
		payload: {
			type: 'object',
			description: 'Further specified in the allOf condition below',
		},
	},
	required: [
		'schema_version',
		'content_type',
		'source_id',
		'revision_id',
		'name',
		'date_sealed',
		'fingerprint',
		'payload',
	],
	oneOf: [
		{
			properties: {
				payload: {
					$ref: `${SCHEMA_ROOT}/Block`,
					properties: {
						content_type: {const: 'block'},
					},
					required: ['content_type'],
				},
			},
			required: ['payload'],
		},
		{
			properties: {
				payload: {
					$ref: `${SCHEMA_ROOT}/Section`,
					properties: {
						content_type: {const: 'section'},
					},
					required: ['content_type'],
				},
			},
			required: ['payload'],
		},
		{
			properties: {
				payload: {
					$ref: `${SCHEMA_ROOT}/Doc`,
					properties: {
						content_type: {const: 'doc-root'},
					},
					required: ['content_type'],
				},
			},
			required: ['payload'],
		},
		{
			properties: {
				payload: {
					$ref: `${SCHEMA_ROOT}/Preset`,
					properties: {
						content_type: {const: 'preset'},
					},
					required: ['content_type'],
				},
			},
			required: ['payload'],
		},
		{
			properties: {
				payload: {
					$ref: `${SCHEMA_ROOT}/SeedDoc`,
					properties: {
						content_type: {const: 'seed'},
					},
					required: ['content_type'],
				},
			},
			required: ['payload'],
		},
	],
	additionalProperties: false,
})

export default SealSchema
