import { error } from '@sveltejs/kit';
import { fetchTags } from '../../../utils/tags';

export async function entries() {
	return (await fetchTags()).map(({ slug }) => ({ tag: slug }));
}

export async function load({ params }: { params: { tag: string } }) {
	const tag = (await fetchTags()).find(({ slug }) => slug === params.tag);
	if (!tag) error(404, 'Tag not found');
	return { label: tag.label, slug: tag.slug, entries: tag.entries };
}
