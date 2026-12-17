import fetchBytes from './fetchBytes';
import fetchNotes from './fetchNotes';
import fetchTalks from './fetchTalks';
import sortDate from './sortDate';
import { parseTags, tagSlug, type ContentEntry } from './content';

export type Tag = { slug: string; label: string; entries: ContentEntry[] };

export async function fetchTags(): Promise<Tag[]> {
	const all = (await Promise.all([fetchBytes(), fetchNotes(), fetchTalks()])).flat();
	const tags = new Map<string, Tag>();

	for (const entry of all) {
		for (const label of parseTags(entry.meta.tags)) {
			const slug = tagSlug(label);
			if (!slug) continue;
			const tag = tags.get(slug) ?? { slug, label, entries: [] };
			tag.entries.push(entry);
			tags.set(slug, tag);
		}
	}

	return [...tags.values()]
		.map((tag) => ({ ...tag, entries: tag.entries.sort(sortDate) }))
		.sort((a, b) => a.label.localeCompare(b.label));
}
