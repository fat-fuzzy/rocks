import {defineDefinitions} from '../index.js'

const EnumsSchema = defineDefinitions({
	seedType: {
		title: 'SeedType',
		type: 'string',
		enum: ['base', 'structure', 'root'],
	},
	docContentType: {
		title: 'DocContentType',
		type: 'string',
		enum: ['section', 'block', 'seed', 'doc-root', 'preset'],
	},
	docVersion: {
		title: 'DocVersion',
		type: 'string',
		enum: ['free', 'ft'],
	},
	// docHeader: {
	// 	title: 'DocHeader',
	// 	type: 'string',
	// 	enum: ['header', 'summary'],
	// },
	// docSection: {
	// 	type: 'string',
	// 	enum: ['skills', 'experience', 'education', 'training', 'publications'],
	// },
	// docVisibility: {
	// 	type: 'string',
	// 	enum: ['public', 'internal', 'sensitive', 'restricted'],
	// },
	// docStatus: {
	// 	type: 'string',
	// 	enum: ['draft', 'published', 'archived'],
	// },
	eventType: {
		title: 'EventType',
		type: 'string',
		enum: ['sent', 'response', 'no-response', 'interview'],
	},
	fileExt: {
		title: 'FileExt',
		type: 'string',
		enum: ['md', 'json', 'txt'],
	},
	// importStatus: {
	// 	title: 'FileExt',
	// 	type: 'string',
	// 	enum: [
	// 		'idle',
	// 		'clearing',
	// 		'backing-up',
	// 		'ready',
	// 		'importing',
	// 		'done',
	// 		'error',
	// 	],
	// },
	// uiDialogState: {
	// 	type: 'string',
	// 	enum: ['idle', 'loading', 'visible', 'closed', 'cancelled'],
	// },
	hashAlgorithm: {
		title: 'HashAlgorithm',
		type: 'string',
		enum: ['base64url', 'sha256'],
	},
	principalKind: {
		title: 'PrincipalKind',
		type: 'string',
		enum: ['human'], // 'service', 'group', 'agent', ...
	},
	resourceKind: {
		title: 'ResourceKind',
		type: 'string',
		enum: ['app', 'namespace', 'document', 'process'], // 'task', ...
	},
	roleAction: {
		title: 'RoleAction',
		type: 'string',
		enum: ['read', 'write'],
	},
})

export default EnumsSchema
