import {SCHEMA_VERSION} from '../../../config/setup.js'
import {defineSchema, anonymousSchema} from '../../index.js'

import BaseSchema from '../../primitives/Base.schema.js'
import ExternalEventSchema from '../../primitives/ExternalEvent.schema.js'

import SealedDocSchema from '../seal/SealedDoc.schema.js'
import OfferSchema from './Offer.schema.js'

// sketch only: names of $refs are guesses, check them against your primitives
const CandidatureSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: 'https://fat-fuzzy.rocks/schemas/Candidature',
	type: 'object',
	properties: {
		description: {
			type: 'string',
			const: 'Candidature process for a job',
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
		date_archived: {
			$ref: '#/$defs/dateString',
		},
		events: {
			type: 'array',
			items: {
				$ref: '#/$defs/ExternalEvent',
			},
		},
		seals: {
			type: 'array',
			items: {
				$ref: '#/$defs/SealedDoc',
			},
		},
		preset_id: {
			$ref: '#/$defs/uuid',
		},
		offer: {
			$ref: '#/$defs/Offer',
		},
	},
	required: ['schema_version', 'id', 'date_created', 'events', 'seals'],
	additionalProperties: false,
	$defs: {
		...BaseSchema,
		SealedDoc: anonymousSchema(SealedDocSchema),
		Offer: anonymousSchema(OfferSchema),
		ExternalEvent: anonymousSchema(ExternalEventSchema),
		SealedSection: {$ref: '#/$defs/SealedDoc/$defs/SealedSection'},
		SealedSubsection: {
			$ref: '#/$defs/SealedDoc/$defs/SealedSection/$defs/SealedSubsection',
		},
		SealedBlock: {
			$ref: '#/$defs/SealedDoc/$defs/SealedSection/$defs/SealedSubsection/$defs/SealedBlock',
		},
		Prose: {$ref: '#/$defs/SealedDoc/$defs/SealedSection/$defs/Prose'},
		Fingerprint: {
			$ref: '#/$defs/SealedDoc/$defs/SealedSection/$defs/Fingerprint',
		},
		Human: {$ref: '#/$defs/Offer/$defs/Human'},
		Principal: {$ref: '#/$defs/Offer/$defs/Human/$defs/Principal'},
		principalId: {
			$ref: '#/$defs/Offer/$defs/Human/$defs/Principal/$defs/principalId',
		},
	},
})

export default CandidatureSchema
