import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import sortDate from './sortDate';

export type Metadata = {
	title: string;
	summary: string;
	createdAt: string;
	updatedAt?: string;
	tags?: string;
	author?: string;
	image?: string;
	readingTime?: number;
	toc?: TocItem[];
};

export type TocItem = { id: string; text: string; depth: number };

type Module = { metadata: Metadata; default: Component };

export type ContentEntry = {
	meta: Metadata;
	path: string;
};

type Glob = Record<string, () => Promise<unknown>>;

const isValidDate = (value: unknown) => !Number.isNaN(new Date(value as string).getTime());

// Fails the build on bad front matter instead of rendering "Invalid Date".
function validateMetadata(meta: Metadata, source: string) {
	const problems: string[] = [];
	if (!meta.title) problems.push('title');
	if (!meta.summary) problems.push('summary');
	if (!isValidDate(meta.createdAt)) problems.push('createdAt');
	if (meta.updatedAt !== undefined && !isValidDate(meta.updatedAt)) problems.push('updatedAt');
	if (problems.length) {
		throw new Error(`Invalid front matter in ${source}: ${problems.join(', ')}`);
	}
}

// `collection` is the URL segment, e.g. "bytes".
export async function loadEntries(collection: string, files: Glob): Promise<ContentEntry[]> {
	const entries = await Promise.all(
		Object.entries(files).map(async ([file, resolver]) => {
			const module = (await resolver()) as Module;
			validateMetadata(module.metadata ?? ({} as Metadata), file);
			const slug = file.split('/').pop()!.replace(/\.md$/, '');
			// The index is only needed on the post page, so keep it out of list data.
			const meta: Metadata = { ...module.metadata, createdAt: toIso(module.metadata.createdAt) };
			delete meta.toc;
			return {
				meta,
				path: `${collection}/${slug}`
			};
		})
	);
	return entries.sort(sortDate);
}

export async function loadPost(importer: () => Promise<Module>) {
	let post: Module;
	try {
		post = await importer();
	} catch {
		error(404, 'Not found');
	}
	const { title, createdAt, updatedAt, summary, tags, author, image, readingTime, toc } =
		post.metadata;
	return {
		title,
		createdAt: toIso(createdAt),
		updatedAt: toIso(updatedAt ?? createdAt),
		summary,
		tags: parseTags(tags),
		author,
		image: image ?? 'none',
		readingTime,
		toc: toc ?? [],
		content: post.default
	};
}

export const parseTags = (tags?: string) =>
	String(tags ?? '')
		.split(',')
		.map((tag) => tag.trim())
		.filter(Boolean);

// Tags like "c++" must map to a URL-safe slug that stays unique.
export const tagSlug = (tag: string) =>
	tag
		.toLowerCase()
		.replace(/\+/g, '-plus')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');

export const toIso = (value: string | Date) => new Date(value).toISOString();

export const formatDate = (value: string | Date) => new Date(value).toDateString();
