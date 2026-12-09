import type {SeedDoc} from '#types'

import {error} from '@sveltejs/kit'

import cvParser from '#data/doc/cv-io-markdown.js'
import {getRouteNameFromRouteId} from '#lib/common/routing.js'

export const prerender = true

export const load = async ({params, url}) => {
	// Initial seed formats
	const seedMetadata = await cvParser.parseMarkdownCvSeed()

	if (!seedMetadata) {
		return
	}

	const contentPromises: Promise<SeedDoc | void>[] = []

	let cta
	if (params.cta) {
		cta = params.cta
	} else if (url.pathname === '/') {
		cta = url.pathname
	} else {
		try {
			cta = getRouteNameFromRouteId(url.pathname)
		} catch {
			error(404, 'Not found')
		}
	}

	if (!cta) {
		error(404, 'Not found')
	}

	const {languages, formats} = seedMetadata

	if (!languages || !formats) {
		error(404, 'Not found')
	}

	const metadata = await cvParser.parseMarkdownCvMeta({
		formats,
	})

	if (!metadata?.base || !metadata?.structure) {
		error(404, 'Not found')
	}

	for (const language of languages) {
		for (const format of formats) {
			contentPromises.push(
				cvParser.parseMarkdownCvContent({
					language,
					format,
				}),
			)
		}
	}

	const content = await Promise.all(contentPromises)

	return {
		cta,
		...metadata,
		seed: {content, structure: metadata.structure},
	}
}
