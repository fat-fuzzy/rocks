import {SCHEMA_ROOT} from '../../../config/setup.js'
import {defineSchema} from '../../index.js'

const FileExtSchema = defineSchema({
	$schema: 'https://json-schema.org/draft/2020-12/schema',
	$id: `${SCHEMA_ROOT}/FileExt`,
	description: 'Accepted file extensions',
	title: 'FileExt',
	type: 'string',
	enum: ['md', 'json', 'txt'],
})

export default FileExtSchema
