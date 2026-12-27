import {SCHEMA_ROOT, SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const SealedBlockSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/SealedBlock`,
	title: 'SealedBlock',
	type: 'object',
	properties: {
		schema_version: {
			$ref: `${SCHEMA_ROOT}/SchemaVersion`,
			const: SCHEMA_VERSION,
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
		fingerprint: {
			$ref: `${SCHEMA_ROOT}/Fingerprint`,
		},
		//FIXME: payload should be something else ?
		payload: {
			$ref: `${SCHEMA_ROOT}/Block`,
		},
	},
	required: [
		'schema_version',
		'source_id',
		'revision_id',
		'name',
		'content',
		'fingerprint',
	],
	additionalProperties: false,
})

export default SealedBlockSchema
