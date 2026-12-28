import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import { findContributor } from '../data/contributors';
import { historyFor } from './git-history';

export type Article = CollectionEntry<'articles'>;

export const isScheduled = (article: Article) => article.data.date.valueOf() > Date.now();

export async function getArticles(): Promise<Article[]> {
	const all = await getCollection('articles', (article) => import.meta.env.DEV || (!article.data.draft && !isScheduled(article)));
	return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const articleUrl = (article: Article) => `/articles/${article.id}/`;

export const formatDate = (date: Date) =>
	new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(date);

export function readingMinutes(body = '') {
	const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

const day = (date: Date) => date.toISOString().slice(0, 10);

export function updatedDate(article: Article) {
	const commit = article.filePath ? historyFor(article.filePath)?.commits[0] : undefined;
	const updated = article.data.updated ?? (commit && new Date(commit.date * 1000));
	return updated && day(updated) > day(article.data.date) ? updated : undefined;
}

export const editUrl = (article: Article) =>
	article.filePath ? `https://github.com/CleanroomMC/Website/edit/main/${article.filePath}` : false;

export const tagSlug = (tag: string) =>
	tag
		.trim()
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-|-$/g, '');

export const tagUrl = (tag: string) => `/articles/tags/${tagSlug(tag)}/`;

export function getTags(articles: Article[]) {
	const tags = new Map<string, { slug: string; label: string; articles: Article[] }>();
	for (const article of articles) {
		for (const label of article.data.tags) {
			const slug = tagSlug(label);
			if (!slug) continue;
			const tag = tags.get(slug) ?? { slug, label, articles: [] };
			if (!tag.articles.includes(article)) tag.articles.push(article);
			tags.set(slug, tag);
		}
	}
	return [...tags.values()];
}

const ORG = { '@type': 'Organization', name: 'CleanroomMC', url: 'https://cleanroommc.com/', logo: 'https://cleanroommc.com/cleanroom.png' };

export async function articleHead(article: Article, site: URL) {
	const { title, description, date, authors, cover, coverAlt, tags } = article.data;
	const url = new URL(articleUrl(article), site).href;
	const modified = (updatedDate(article) ?? date).toISOString();
	const share = cover && (await getImage({ src: cover, width: 1200, height: 630, fit: 'cover', format: 'jpg' }));
	const image = new URL(share ? share.src : `/og/articles/${article.id}.jpg`, site).href;
	const people = authors.map(resolveAuthor).map((a) => ({ '@type': 'Person', name: a.name, ...(a.url && { url: a.url }) }));
	const data = {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: title,
		description,
		image: [image],
		datePublished: date.toISOString(),
		dateModified: modified,
		author: people.length ? people : ORG,
		publisher: ORG,
		mainEntityOfPage: url,
		...(tags.length && { keywords: tags.join(', ') }),
	};
	const meta = (key: 'property' | 'name', name: string, content: string) => ({ tag: 'meta' as const, attrs: { [key]: name, content } });
	return [
		...feedHead,
		meta('property', 'article:published_time', date.toISOString()),
		meta('property', 'article:modified_time', modified),
		...(share
			? [
					meta('property', 'og:image', image),
					meta('property', 'og:image:type', 'image/jpeg'),
					meta('property', 'og:image:alt', coverAlt || title),
					meta('name', 'twitter:image', image),
					meta('name', 'twitter:image:alt', coverAlt || title),
				]
			: []),
		{ tag: 'script' as const, attrs: { type: 'application/ld+json' }, content: JSON.stringify(data).replace(/</g, '\\u003c') },
	];
}

export const feedHead = [
	{ tag: 'link' as const, attrs: { rel: 'alternate', type: 'application/rss+xml', title: 'Cleanroom articles', href: '/articles/rss.xml' } },
];

export interface ArticleAuthor {
	name: string;
	avatar?: string;
	url?: string;
}

export function resolveAuthor(author: Article['data']['authors'][number]): ArticleAuthor {
	if (typeof author !== 'string') return author;
	const known = findContributor(author);
	const avatar = known?.avatar?.includes('avatars.githubusercontent.com') ? `${known.avatar}${known.avatar.includes('?') ? '&' : '?'}s=64` : known?.avatar;
	return { name: known?.name ?? author, avatar, url: known?.github ? `https://github.com/${known.github}` : undefined };
}

export const articleSidebar = (articles: Article[]) => [
	{ label: 'All articles', link: '/articles/' },
	{ label: 'Recent', items: articles.slice(0, 20).map((a) => ({ label: a.data.title, link: articleUrl(a) })) },
];
