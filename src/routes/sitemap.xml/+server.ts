import fetchBytes from '../../utils/fetchBytes';
import fetchNotes from '../../utils/fetchNotes';
import fetchTalks from '../../utils/fetchTalks';
import { fetchTags } from '../../utils/tags';
import { website } from '$lib/info';

export const prerender = true;

type Url = { path: string; lastmod?: string };

export async function GET() {
	const [bytes, notes, talks, tags] = await Promise.all([
		fetchBytes(),
		fetchNotes(),
		fetchTalks(),
		fetchTags()
	]);

	const urls: Url[] = [
		{ path: '' },
		{ path: '/bytes' },
		{ path: '/notes' },
		{ path: '/talks' },
		{ path: '/projects' },
		{ path: '/contact' },
		{ path: '/guestbook' },
		{ path: '/tags' },
		...tags.map((tag) => ({ path: `/tags/${tag.slug}` })),
		...[...bytes, ...notes, ...talks].map((entry) => ({
			path: `/${entry.path}`,
			lastmod: new Date(entry.meta.updatedAt ?? entry.meta.createdAt).toISOString()
		}))
	];

	const body = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls
		.map(
			({ path, lastmod }) => `
  <url>
    <loc>${website}${path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`
		)
		.join('')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Cache-Control': 'max-age=0, s-maxage=600',
			'Content-Type': 'application/xml'
		}
	});
}
