import {schemas} from '@fat-fuzzy/validation'
import {defineSchema} from '../index.js'

/** @type {{[key: string]: import('json-schema-to-typescript').JSONSchema}} */
// @ts-expect-error these are JSON Schema definitions from @fat-fuzzy/validation package
const externalNamespace = schemas.NamespaceSchema

const NamespaceSchema = defineSchema({
	title: 'Namespace',
	...externalNamespace,
})

export default NamespaceSchema
