import { getCollection, type CollectionEntry } from 'astro:content';
import { contributors } from '../data/contributors';

export type Article = CollectionEntry<'articles'>;

export async function getArticles(): Promise<Article[]> {
	const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
	return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const articleUrl = (article: Article) => `/articles/${article.id}/`;

export const formatDate = (date: Date) =>
	new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(date);

export function readingMinutes(body = '') {
	const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

export interface ArticleAuthor {
	name: string;
	avatar?: string;
	url?: string;
}

export function resolveAuthor(name: string): ArticleAuthor {
	const key = name.trim().toLowerCase();
	const known = contributors.find((c) => [c.name, c.github, ...(c.aliases ?? [])].some((n) => n?.toLowerCase() === key));
	const avatar = known?.avatar?.includes('avatars.githubusercontent.com') ? `${known.avatar}${known.avatar.includes('?') ? '&' : '?'}s=64` : known?.avatar;
	return { name: known?.name ?? name, avatar, url: known?.github ? `https://github.com/${known.github}` : undefined };
}

export const articleSidebar = (articles: Article[]) => [
	{ label: 'All articles', link: '/articles/' },
	{ label: 'Recent', items: articles.slice(0, 20).map((a) => ({ label: a.data.title, link: articleUrl(a) })) },
];
