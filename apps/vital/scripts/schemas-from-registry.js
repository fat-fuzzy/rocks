import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

import {SCHEMA_ROOT} from '../src/config/setup.js'

// Resolve relative to this script file
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../src/lib/generated/ajv/')

// Shape 1: for AJV — each schema self-contained with its own $id
export async function generatedAjvSchemas(registry) {
	const schemas = Object.values(registry).flatMap((group) =>
		Object.entries(group).map(([name, {schema}]) => {
			if (!schema) {
				throw Error(`Schema ${name} does not exist`)
			}

			if (schema.type !== 'object') {
				console.warn(`Schema ${name} is declared as ${schema.type}`)
			}

			return [
				name,
				{
					...schema,
					$id: schema.$id?.startsWith(SCHEMA_ROOT)
						? schema.$id
						: `${SCHEMA_ROOT}/${name}`, // ensure $id present with SCHEMA_ROOT prefix
					$schema: 'https://json-schema.org/draft/2020-12/schema',
				},
			]
		}),
	)

	const subDir = path.resolve(outDir, `./schemas`)
	fs.mkdirSync(subDir, {recursive: true}) // ensure directory exists

	// Compile each root schema independently

	for (const item of schemas) {
		const [name, schema] = item
		fs.writeFileSync(
			path.join(subDir, `${name}.schema.json`),
			JSON.stringify(schema, null, 2),
		)
	}
}

// Shape 2: for type generation — root schemas only, children anonymous in definitions
export function buildTypeSchemas(registry) {
	return Object.values(registry).flatMap((group) =>
		Object.entries(group)
			.filter(([, {isRoot}]) => isRoot) // only compile root schemas
			.map(([name, {schema}]) => ({name, schema})),
	)
}
