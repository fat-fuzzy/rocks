/**
 * Tests for src/ajv/config/loadConfig.js and src/ajv/config/mergeSchemas.js
 *
 * Run with: npx vitest run tests/config
 * (Or via your existing `vitest.config.js`)
 */

import {describe, it, expect, beforeEach, afterEach} from 'vitest'
import fs from 'fs'
import path from 'path'
import os from 'os'
import {SCHEMA_ROOT} from '../../src/ajv/in/ajv.schemas.js'

// ---------------------------------------------------------------------------
// Helpers — temporary directory fixture
// ---------------------------------------------------------------------------

let tmpDir: string = ''

beforeEach(() => {
	tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fat-fuzzy-test-'))
})

afterEach(() => {
	fs.rmSync(tmpDir, {recursive: true, force: true})
})

function writeTmp(relPath: string, content: string | object) {
	const full = path.join(tmpDir, relPath)
	fs.mkdirSync(path.dirname(full), {recursive: true})
	fs.writeFileSync(
		full,
		typeof content === 'string' ? content : JSON.stringify(content),
	)
	return full
}

// ---------------------------------------------------------------------------
// loadConfig
// ---------------------------------------------------------------------------

describe('loadConfig', async () => {
	const {loadConfig} = await import('../../src/ajv/config/loadConfig.js')

	it('returns null when no config file exists', async () => {
		const result = await loadConfig({cwd: tmpDir})
		expect(result).toBeNull()
	})

	it('loads a valid config and resolves paths', async () => {
		const schemasDir = path.join(tmpDir, 'schemas')
		fs.mkdirSync(schemasDir)

		const schemaFile = path.join(schemasDir, 'my.schema.json')
		fs.writeFileSync(schemaFile, JSON.stringify({type: 'object'}))

		const outDir = path.join(tmpDir, 'out')

		const configContent = `export default {
  validation: {
    schemasDir: './schemas',
    outDir: './out',
    schemas: {
      MySchema: {
        file: 'my.schema.json',
        exportName: 'MyValidationFunction',
        $id: '${SCHEMA_ROOT}/MySchema',
      }
    }
  }
}`
		writeTmp('fat-fuzzy.config.js', configContent)

		const result = await loadConfig({cwd: tmpDir})
		expect(result).not.toBeNull()
		expect(result?.validation).not.toBeNull()

		if (result?.validation) {
			expect(result.validation.schemasDir).toBe(schemasDir)
			expect(result.validation.outDir).toBe(outDir)
			expect(result.validation.schemas.MySchema.file).toBe(schemaFile)
		}
	})

	it('throws if config $id is not a valid URL', async () => {
		const configContent = `export default {
  validation: {
    schemasDir: './schemas',
    outDir: './out',
    schemas: {
      MySchema: {
        file: 'my.schema.json',
        exportName: 'MyValidationFunction',
        $id: '${SCHEMA_ROOT}@evil.com/MySchema',
      }
    }
  }
}`
		writeTmp('fat-fuzzy.config.js', configContent)
		await expect(loadConfig({cwd: tmpDir})).rejects.toThrow(
			'fat-fuzzy: invalid config at',
		)
	})

	it('throws when schemasDir does not exist', async () => {
		const configContent = `export default {
  validation: {
    schemasDir: './nonexistent',
    outDir: './out',
    schemas: {}
  }
}`
		writeTmp('fat-fuzzy.config.js', configContent)
		await expect(loadConfig({cwd: tmpDir})).rejects.toThrow('does not exist')
	})

	it('throws when a schema file does not exist', async () => {
		const schemasDir = path.join(tmpDir, 'schemas')
		fs.mkdirSync(schemasDir)

		const configContent = `export default {
  validation: {
    schemasDir: './schemas',
    outDir: './out',
    schemas: {
      Foo: {
        file: 'missing.json',
        exportName: 'FooFn',
        $id: 'https://example.com/schemas/Foo',
      }
    }
  }
}`
		writeTmp('fat-fuzzy.config.js', configContent)
		await expect(loadConfig({cwd: tmpDir})).rejects.toThrow(
			'fat-fuzzy: invalid config',
		)
	})

	it('respects explicit configPath option', async () => {
		const schemasDir = path.join(tmpDir, 'schemas')
		fs.mkdirSync(schemasDir)

		const configContent = `export default {
  validation: {
    schemasDir: '${schemasDir}',
    outDir: '${path.join(tmpDir, 'out')}',
    schemas: {}
  }
}`
		const configPath = writeTmp('custom.config.js', configContent)

		const result = await loadConfig({cwd: '/tmp', configPath})
		expect(result).not.toBeNull()
	})
})

// ---------------------------------------------------------------------------
// mergeSchemas
// ---------------------------------------------------------------------------

describe('mergeSchemas', async () => {
	const {mergeSchemas, BUILT_IN_NAMES} =
		await import('../../src/ajv/config/mergeSchemas.js')

	it('returns all built-ins when no consumer config is provided', async () => {
		const {schemas, exportMap} = await mergeSchemas(null)

		// One schema per built-in
		expect(schemas).toHaveLength(BUILT_IN_NAMES.length)
		// Export map has an entry for each built-in
		expect(Object.keys(exportMap)).toHaveLength(BUILT_IN_NAMES.length)
	})

	it('adds a new consumer schema alongside built-ins', async () => {
		const schemaFile = writeTmp('schemas/address.json', {
			$schema: 'https://json-schema.org/draft/2020-12/schema',
			$id: 'https://example.com/schemas/Address',
			type: 'object',
			properties: {street: {type: 'string'}},
		})

		const {schemas, exportMap} = await mergeSchemas({
			schemasDir: path.join(tmpDir, 'schemas'),
			outDir: path.join(tmpDir, 'out'),
			schemas: {
				Address: {
					file: schemaFile,
					exportName: 'AddressValidationFunction',
					$id: 'https://example.com/schemas/Address',
				},
			},
		})

		expect(schemas).toHaveLength(BUILT_IN_NAMES.length + 1)
		expect(exportMap.AddressValidationFunction).toBe(
			'https://example.com/schemas/Address',
		)
	})
	it('throws if config $id collides with a built-in schema $id', async () => {
		const customForm = {} // content not necessary here
		const schemaFile = writeTmp('schemas/sign-up.json', customForm)

		await expect(
			mergeSchemas({
				schemasDir: path.join(tmpDir, 'schemas'),
				outDir: path.join(tmpDir, 'out'),
				schemas: {
					Form: {
						file: schemaFile,
						exportName: 'FormValidationFunction',
						$id: `${SCHEMA_ROOT}/Form`,
					},
				},
			}),
		).rejects.toThrow(
			`mergeSchemas: Schema with $id ${SCHEMA_ROOT}/Form already exists`,
		)
	})

	it('throws if config $id differs from corresponding schema $id', async () => {
		const customForm = {
			$schema: 'https://json-schema.org/draft/2020-12/schema',
			$id: `${SCHEMA_ROOT}/CustomForm`,
			$defs: {
				CustomFormSchema: {
					type: 'object',
					properties: {
						email: {type: 'string', format: 'email'},
						custom: {type: 'boolean'},
					},
					required: ['email'],
				},
			},
		}
		const schemaFile = writeTmp('schemas/sign-up.json', customForm)

		await expect(
			mergeSchemas({
				schemasDir: path.join(tmpDir, 'schemas'),
				outDir: path.join(tmpDir, 'out'),
				schemas: {
					MyForm: {
						file: schemaFile,
						exportName: 'FormValidationFunction',
						$id: `${SCHEMA_ROOT}/MyForm`,
					},
				},
			}),
		).rejects.toThrow(
			'mergeSchemas: fat-fuzzy.config.js $id for MyForm does not match schema $id',
		)
	})
})
