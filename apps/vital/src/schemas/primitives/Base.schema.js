import {schemas, patterns} from '@fat-fuzzy/validation'
import {defineDefinitions} from '../index.js'
const {
	VERSION_PATTERN,
	SLUG_PATTERN,
	LANGUAGE_PATTERN,
	TITLE_PATTERN,
	PATH_PATTERN,
	DATE_STRING_PATTERN,
	QUERY_STRING_PATTERN,
	BASE64_PATTERN,
} = patterns

import EnumsSchema from './Enums.schema.js'

/** @type {{[key: string]: import('json-schema-to-typescript').JSONSchema}} */
// @ts-expect-error these are JSON Schema definitions from @fat-fuzzy/validation package
const externalBase = schemas.BaseSchema
/**
 * Base types used for validating data at transform boundaries:
 * aggregate <> bridge <> worker <> storage
 * when importing BaseSchema definitions into schema objects:
 * define a property:
 *  $defs: {
 *    ...BaseSchema
 * }
 * use `#/$defs/*`
 * If using nested references in an object (not included in BaseSchema)
 * define a property:
 *  $defs : {
 *    ...BaseSchema
 * }
 * use `#/$defs /*`
 * If referencing an object ObjA's nested reference: $defs/X from another schema object ObjB:
 * Import schema ObjB into ObjA, then
 *
 * import {anonymousSchema} from 'src/schemas/index.js'
 *
 * define a property:
 *  $defs: {
 *    ObjB: anonymousSchema(ObjBSchema)
 * }
 *
 * then reference ObjB's nested property like this:
 * #/$defs/ObjB/$defs/X
 *
 * Stated generically: #/$defs/<Name>/$defs/<def>
 *
 */
const BaseSchema = defineDefinitions({
	...externalBase,
	...EnumsSchema,
	schemaVersion: {
		type: 'string',
		pattern: VERSION_PATTERN,
	},
	slug: {
		type: 'string',
		allOf: [{pattern: SLUG_PATTERN}, {minLength: 2}, {maxLength: 64}],
	},
	docLanguage: {
		oneOf: [
			{
				type: 'string',
				allOf: [{pattern: LANGUAGE_PATTERN}, {minLength: 2}, {maxLength: 2}],
			},
			{
				type: 'null',
			},
		],
	},
	title: {
		type: 'string',
		allOf: [{pattern: TITLE_PATTERN}, {minLength: 0}, {maxLength: 64}],
	},
	path: {
		type: 'string',
		allOf: [{pattern: PATH_PATTERN}, {minLength: 3}, {maxLength: 64}],
	},
	rank: {
		type: 'integer',
		allOf: [
			{minimum: 1},
			{maximum: 500}, // adjust as necessary
		],
	},
	query: {
		type: 'string',
		allOf: [
			{pattern: QUERY_STRING_PATTERN},
			{minLength: 1},
			{maxLength: 10000}, // arbitrary for now, adjust as necessary
		],
	},
	dateString: {
		oneOf: [
			{
				type: 'string',
				allOf: [
					{pattern: DATE_STRING_PATTERN},
					{minLength: 10},
					{maxLength: 10},
				],
			},
			{
				type: 'null',
			},
		],
	},
	hashValue: {
		type: 'string',
		allOf: [
			{contentEncoding: 'base64url'}, // metadata for tools/humans
			{pattern: BASE64_PATTERN},
		],
	},
	ipv4: {
		type: 'string',
		// FIXME: shape check only - not real validation
		pattern: '^(\\d{1,3}\\.){3}\\d{1,3}$',
	},
})

export default BaseSchema
