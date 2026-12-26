import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {compile} from 'json-schema-to-typescript'

import {schemas} from '../src/schemas/Vital.registry.js'
import {buildTypeSchemas} from './schemas-from-registry.js'

// Resolve relative to this script file
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../src/lib/generated/types')

const schemasById = new Map(
	Object.values(schemas)
		.flatMap((group) => Object.values(group))
		.map((entry) => entry.schema)
		.filter(Boolean)
		.map((schema) => [schema.$id, schema]),
)

const compileOptions = {
	unreachableDefinitions: false,
	$refOptions: {
		dereference: {
			circular: false,
		},
		resolve: {
			file: false, // all refs are absolute ids now
			http: {
				read: (file) => {
					const id = file.url.split('#')
					const schema = schemasById.get(id[0])

					if (!schema) {
						throw new Error(`No local schema for $ref: ${file.url}`)
					}

					return structuredClone(schema)
				},
			},
		},
	},
}

function verifySchemas(schemas) {
	// Debug: find schemas with missing or empty $id
	const invalid = schemas.filter(
		({schema}) => !schema.$id || schema.$id.trim() === '',
	)

	if (invalid.length > 0) {
		console.error('Schemas with missing $id:')
		invalid.forEach(({schema}) =>
			console.error(JSON.stringify(schema, null, 2)),
		)
		process.exit(1)
	}

	const ids = schemas.map(({schema}) => schema.$id)
	const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i)

	if (duplicates.length > 0) {
		console.error('Duplicate $id values:', duplicates)
		process.exit(1)
	}
}

async function generateTypes(schemas) {
	// 1. Check schemas for errors
	const typeSchemas = buildTypeSchemas(schemas)
	verifySchemas(typeSchemas)

	// 2. Check for mismatch between title and $id
	const titleMismatched = typeSchemas.filter(
		({name, schema}) =>
			schema.title !== name || schema.$id.split('/').pop() !== name,
	)

	if (titleMismatched.length) {
		console.error(
			'Mismatch between title and $id:',
			titleMismatched.map((b) => b.name),
		)
		process.exit(1)
	}

	fs.mkdirSync(outDir, {recursive: true})

	// 3. Compile each root schema independently
	for (const item of typeSchemas) {
		const {schema, name} = item
		const ts = await compile(schema, name, compileOptions)
		fs.writeFileSync(path.join(outDir, `${name}.ts`), ts)
	}
}

await generateTypes(schemas)
