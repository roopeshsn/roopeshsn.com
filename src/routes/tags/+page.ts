import { fetchTags } from '../../utils/tags';

export async function load() {
	const tags = await fetchTags();
	return { tags: tags.map(({ slug, label, entries }) => ({ slug, label, count: entries.length })) };
}
