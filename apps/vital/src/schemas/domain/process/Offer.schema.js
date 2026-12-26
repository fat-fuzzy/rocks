import {SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema, anonymousSchema} from '../../index.js'

import HumanSchema from '../iam/Human.schema.js'
import PrincipalSchema from '../iam/Principal.schema.js'
import BaseSchema from '../../primitives/Base.schema.js'
import ProseSchema from '../../primitives/Prose.schema.js'

const OfferSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Offer',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Offer description',
		},
		schema_version: {
			$ref: '#/$defs/schemaVersion',
			const: SCHEMA_VERSION,
		},
		date_registered: {
			$ref: '#/$defs/dateString',
		},
		date_due: {
			$ref: '#/$defs/dateString',
		},
		company: {
			$ref: '#/$defs/title',
		},
		recruiter: {
			$ref: '#/$defs/Human',
		},
		content: {
			$ref: '#/$defs/Prose',
		},
	},
	required: [
		'schema_version',
		'date_registered',
		'date_due',
		'company',
		'recruiter',
		'content',
	],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		Human: anonymousSchema(HumanSchema),
		Principal: anonymousSchema(PrincipalSchema),
		Prose: anonymousSchema(ProseSchema),
		principalId: {$ref: '#/$defs/Human/$defs/principalId'},
	},
})

export default OfferSchema
