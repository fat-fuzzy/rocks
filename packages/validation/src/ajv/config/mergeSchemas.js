/**
 * Merges the built-in schema set with consumer-supplied schemas.
 *
 * Each built-in schema has a canonical name (e.g. 'SignUp', 'FormInputs').
 * The consumer config may reference those names with mode 'replace' or 'extend',
 * or introduce entirely new names (implicitly treated as 'replace' of nothing).
 *
 * Result:
 *   - schemas[]   → passed to `new Ajv({ schemas: [...] })`
 *   - exportMap   → passed to `standaloneCode(ajv, exportMap)`
 *                   e.g. { SignUpValidationFunction: 'https://example.com/schemas/SignUpSchema' }
 */

import fs from 'fs'

// ---------------------------------------------------------------------------
// Built-in registry
//
// Each entry describes one built-in schema. The `load` thunk is called lazily
// so that the built-in barrel file is only imported when actually needed.
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} BuiltInDescriptor
 * @property {() => Promise<object>} load       - Returns the JSON Schema object
 * @property {string}                exportName - Default export name for standaloneCode
 * @property {string}                $id        - The schema's $id / definitions key
 */
/** @type {Record<string, BuiltInDescriptor>} */
const BUILT_INS = {
	Form: {
		load: async () => (await import('../in/ajv.schemas.js')).FormSchema,
		exportName: 'FormValidationFunction',
		$id: 'https://fat-fuzzy.rocks/schemas/Form',
	},
	Namespace: {
		load: async () => (await import('../in/ajv.schemas.js')).NamespaceSchema,
		exportName: 'NamespaceValidationFunction',
		$id: 'https://fat-fuzzy.rocks/schemas/Namespace',
	},
	Route: {
		load: async () => (await import('../in/ajv.schemas.js')).RouteSchema,
		exportName: 'RouteValidationFunction',
		$id: 'https://fat-fuzzy.rocks/schemas/Route',
	},
	RouteParam: {
		load: async () => (await import('../in/ajv.schemas.js')).RouteParamSchema,
		exportName: 'RouteParamValidationFunction',
		$id: 'https://fat-fuzzy.rocks/schemas/RouteParam',
	},
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Load a consumer schema from disk. Supports .json and .js/.mjs files.
 * @param {string} filePath  - Absolute path (already resolved by loadConfig)
 * @returns {Promise<object>}
 */
async function loadConsumerSchema(filePath) {
	if (filePath.endsWith('.json')) {
		const raw = fs.readFileSync(filePath, 'utf8')
		try {
			return JSON.parse(raw)
		} catch (error) {
			console.log(
				`mergeSchemas: failed to parse JSON at '${filePath}': ${error.message}`,
			)

			throw error
		}
	}

	// .js / .mjs — dynamic import
	const {pathToFileURL} = await import('url')
	try {
		const mod = await import(pathToFileURL(filePath).href)
		return mod.default ?? mod
	} catch (error) {
		console.log(
			`mergeSchemas: failed to import '${filePath}': ${error.message}`,
		)

		throw error
	}
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} MergeResult
 * @property {object[]}               schemas    - Final schema array for AJV
 * @property {Record<string,string>}  exportMap  - { exportName: $id } for standaloneCode
 */

/**
 * Build the final schema list and export map by merging built-ins with
 * consumer-supplied overrides.
 *
 * @param {import('./loadConfig.js').ValidationConfig|null} validationConfig
 * @returns {Promise<MergeResult>}
 */
export async function mergeSchemas(validationConfig) {
	// Start with all built-ins loaded
	const builtInEntries = await Promise.all(
		Object.entries(BUILT_INS).map(async ([name, descriptor]) => ({
			name,
			schema: await descriptor.load(),
			exportName: descriptor.exportName,
			$id: descriptor.$id,
			active: true, // will be set false if consumer replaces it
		})),
	)

	// Index by name for O(1) lookup
	const byId = Object.fromEntries(builtInEntries.map((e) => [e.$id, e]))

	// Consumer additions / overrides
	const consumerExtras = [] // new schemas not present in built-ins

	if (validationConfig?.schemas) {
		for (const [name, entry] of Object.entries(validationConfig.schemas)) {
			const consumerSchema = await loadConsumerSchema(entry.file)

			if (byId[entry.$id]) {
				throw Error(`mergeSchemas: Schema with $id ${entry.$id} already exists`)
			} else {
				if (consumerSchema.$id !== entry.$id) {
					throw Error(
						`mergeSchemas: fat-fuzzy.config.js $id for ${name} does not match schema $id`,
					)
				}
				// Brand-new schema (no built-in with this name)
				consumerExtras.push({
					name,
					schema: consumerSchema,
					exportName: entry.exportName,
					$id: entry.$id,
					active: true,
				})
			}
		}
	}

	const allEntries = [...builtInEntries, ...consumerExtras]
	const ajvOptions = validationConfig?.ajvOptions || {}

	const schemas = allEntries.map((e) => e.schema)
	const exportMap = Object.fromEntries(
		allEntries.map((e) => [e.exportName, e.$id ?? e.schema.$id]),
	)

	return {schemas, exportMap, ajvOptions}
}

/**
 * Expose built-in names so callers (and tests) can reference them without
 * importing the full barrel.
 */
export const BUILT_IN_NAMES = Object.keys(BUILT_INS)
