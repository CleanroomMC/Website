import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { CollectionEntry } from 'astro:content';
import { seoDescription, seoTitle } from './lib/seo';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

export const onRequest = defineRouteMiddleware(async (context) => {
	const { entry, head, siteTitle, toc } = context.locals.starlightRoute;
	const has = (key: string, value: string) => head.some((h) => h.attrs?.[key] === value);

	if (entry.id === '404') {
		entry.data.draft = false;
		context.locals.starlightRoute.head = head.filter((tag) => tag.attrs?.rel !== 'canonical');
		return;
	}

	const [top, first] = toc?.items ?? [];
	if (top?.slug === '_top' && first?.text.trim() === top.text) {
		top.children = first.children;
		toc?.items.splice(1, 1);
	}

	if (entry.filePath) {
		const doc = entry as CollectionEntry<'docs'>;
		const title = await seoTitle(doc);
		const description = await seoDescription(doc);
		for (const h of head) {
			if (h.tag === 'title') h.content = `${title} | ${siteTitle}`;
			if (h.attrs?.property === 'og:title') h.attrs.content = title;
			if (description && (h.attrs?.name === 'description' || h.attrs?.property === 'og:description')) h.attrs.content = description;
		}
	}

	if (has('property', 'og:image')) return;
	const image = new URL(`/og/${entry.id}.jpg`, context.site ?? context.url).href;
	const alt = `${entry.data.title} | CleanroomMC`;
	head.push(
		{ tag: 'meta', attrs: { property: 'og:image', content: image } },
		{ tag: 'meta', attrs: { property: 'og:image:type', content: 'image/jpeg' } },
		{ tag: 'meta', attrs: { property: 'og:image:width', content: String(OG_WIDTH) } },
		{ tag: 'meta', attrs: { property: 'og:image:height', content: String(OG_HEIGHT) } },
		{ tag: 'meta', attrs: { property: 'og:image:alt', content: alt } },
		{ tag: 'meta', attrs: { name: 'twitter:image', content: image } },
		{ tag: 'meta', attrs: { name: 'twitter:image:alt', content: alt } },
	);
});
