import fetchBytes from '../../utils/fetchBytes';
import { escapeXml } from '../../utils/xml';
import { name, website } from '$lib/info';

export const prerender = true;

export async function GET() {
	const bytes = await fetchBytes();

	const items = bytes
		.map(
			(byte) => `
    <item>
      <guid>${website}/${byte.path}</guid>
      <title>${escapeXml(byte.meta.title)}</title>
      <description>${escapeXml(byte.meta.summary)}</description>
      <link>${website}/${byte.path}</link>
      <pubDate>${new Date(byte.meta.createdAt).toUTCString()}</pubDate>
    </item>`
		)
		.join('');

	const body = `<?xml version="1.0" encoding="UTF-8" ?>
<rss xmlns:atom="http://www.w3.org/2005/Atom" version="2.0">
  <channel>
    <title>${escapeXml(name)}'s blog</title>
    <link>${website}/bytes</link>
    <description>Bytes are a shorter form of a blog post that is not boring, clear, and concise.</description>
    <atom:link href="${website}/rss.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`;

	return new Response(body, {
		headers: {
			'Cache-Control': 'max-age=0, s-maxage=600',
			'Content-Type': 'application/xml'
		}
	});
}
