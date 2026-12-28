import { getCollection, type CollectionEntry } from 'astro:content';
import { eyebrowFor } from './og';

type Doc = CollectionEntry<'docs'>;

const MAX_DESCRIPTION = 155;
const MODS = 'groovy-script/mods/';
const EVENTS = 'groovy-script/minecraft/events/';

const SUFFIXES: [prefix: string, suffix: string][] = [
	['wiki/modpack-specific/', ' on Cleanroom Loader'],
	['wiki/modularui/', ' - ModularUI'],
	['wiki/forge-mod-development/mixin/', ' - Minecraft 1.12.2 Mixins'],
	['wiki/forge-mod-development/', ' - Forge 1.12.2 Modding'],
	['renderbook/', ' - RenderBook'],
	['groovy-script/', ' - GroovyScript'],
];

let modTitles: Promise<Map<string, string>> | undefined;
function modTitle(id: string) {
	modTitles ??= getCollection('docs', (doc) => /^groovy-script\/mods\/[^/]+$/.test(doc.id)).then(
		(docs) => new Map(docs.map((doc) => [doc.id, doc.data.title])),
	);
	return modTitles.then((titles) => titles.get(id.split('/').slice(0, 3).join('/')));
}

const eventClass = (doc: Doc) =>
	doc.id.startsWith(EVENTS) ? doc.body?.match(/^import (?:static )?(?:[a-z_][\w]*\.)+([A-Z][\w.]*)/m)?.[1] : undefined;

export function clip(text: string, max = MAX_DESCRIPTION) {
	if (text.length <= max) return text;
	const sentence = text.slice(0, max + 1).match(/^.{70,}[.!?](?=\s)/)?.[0];
	if (sentence) return sentence;
	const cut = text.slice(0, max);
	return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.-]+$/, '')}…`;
}

const plain = (markdown: string) =>
	markdown
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/(\*\*|__|[*`])/g, '')
		.replace(/\s+/g, ' ')
		.trim();

function firstParagraph(body = '') {
	const blocks = body
		.replace(/^(`{3,}|~{3,})[\s\S]*?^\1\s*$/gm, '')
		.replace(/^(import|export) .*$/gm, '')
		.replace(/^:::.*$/gm, '')
		.split(/\n\s*\n/);
	return blocks
		.filter((block) => !/^\s*([#>|<]|[-*+] |\d+\. |!\[)/.test(block))
		.map(plain)
		.find((text) => text.length >= 40);
}

function list(items: string[], max: number) {
	const shown = items.slice(0, max);
	if (items.length > max) return `${shown.join(', ')} and more`;
	return shown.length > 1 ? `${shown.slice(0, -1).join(', ')} and ${shown.at(-1)}` : shown.join('');
}

async function pageName(doc: Doc) {
	const name = eventClass(doc) ?? doc.data.title;
	const mod = doc.id.startsWith(MODS) ? await modTitle(doc.id) : undefined;
	return mod && !name.toLowerCase().includes(mod.toLowerCase()) ? `${mod} ${name}` : name;
}

export async function seoTitle(doc: Doc) {
	if (doc.data.seoTitle) return doc.data.seoTitle;
	const suffix = SUFFIXES.find(([prefix]) => doc.id.startsWith(prefix))?.[1] ?? '';
	return `${await pageName(doc)}${suffix}`;
}

export async function seoDescription(doc: Doc) {
	const { title, description } = doc.data;
	if (description) {
		if (!doc.id.startsWith(MODS)) return description;
		const full = `${description.replace(/[^.!?]$/, '$&.')} GroovyScript docs for ${await pageName(doc)}.`;
		return full.length <= MAX_DESCRIPTION ? full : description;
	}
	const event = eventClass(doc);
	if (event) return clip(`How to listen to ${event} in GroovyScript for Minecraft 1.12.2: the import, methods and parent events.`);
	if (doc.id.startsWith(MODS)) {
		const pages = [...(doc.body ?? '').matchAll(/^\* \[([^\]]+)\]/gm)].map((m) => m[1]);
		const name = await pageName(doc);
		for (let max = pages.length ? 4 : 0; max > 0; max--) {
			const text = `GroovyScript support for ${name} in Minecraft 1.12.2, with docs and examples for ${list(pages, max)}.`;
			if (text.length <= MAX_DESCRIPTION || max === 1) return clip(text);
		}
	}
	const text = firstParagraph(doc.body);
	if (text) return clip(text);
	const section = eyebrowFor(doc.id);
	return section ? `${title} in the ${section.replace(' · ', ' ')} docs for Minecraft 1.12.2.` : undefined;
}
