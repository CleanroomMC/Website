import type { APIRoute } from 'astro';
import { articleUrl, getArticles, resolveAuthor } from '../../lib/articles';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const GET: APIRoute = async ({ site, url }) => {
	const base = site ?? url;
	const abs = (path: string) => esc(new URL(path, base).href);
	const items = (await getArticles()).map((article) => {
		const { title, description, date, authors, tags } = article.data;
		const link = abs(articleUrl(article));
		return [
			'<item>',
			`<title>${esc(title)}</title>`,
			`<link>${link}</link>`,
			`<guid>${link}</guid>`,
			`<pubDate>${date.toUTCString()}</pubDate>`,
			`<description>${esc(description)}</description>`,
			...authors.map((a) => `<dc:creator>${esc(resolveAuthor(a).name)}</dc:creator>`),
			...tags.map((tag) => `<category>${esc(tag)}</category>`),
			'</item>',
		].join('');
	});
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>Cleanroom articles</title><link>${abs('/articles/')}</link><description>Articles from the Cleanroom team.</description><language>en</language><atom:link href="${abs('/articles/rss.xml')}" rel="self" type="application/rss+xml"/>${items.join('')}</channel></rss>`;
	return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
