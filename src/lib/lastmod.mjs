import { execFileSync } from 'node:child_process';

const SOURCES = [
	[/^src\/content\/docs\//, '/'],
	[/^src\/content\/articles\//, '/articles/'],
];

const slug = (part) =>
	part
		.toLowerCase()
		.replace(/[^\p{L}\p{N}_\- ]/gu, '')
		.replace(/ /g, '-');

function routeOf(file) {
	const source = SOURCES.find(([root]) => root.test(file));
	if (!source || !/\.mdx?$/.test(file)) return;
	const parts = file.replace(source[0], '').replace(/\.mdx?$/, '').split('/').map(slug);
	if (parts.at(-1) === 'index') parts.pop();
	return `${source[1]}${parts.map((p) => `${p}/`).join('')}`;
}

let dates;
export function lastModified(pathname) {
	if (!dates) {
		dates = new Map();
		try {
			const log = execFileSync('git', ['-c', 'core.quotepath=off', 'log', '--name-only', '--format=%x1e%ct', '--', 'src/content'], {
				encoding: 'utf8',
				maxBuffer: 1 << 30,
				stdio: ['ignore', 'pipe', 'ignore'],
			});
			for (const commit of log.split('\x1e').slice(1)) {
				const [time, ...files] = commit.split('\n');
				for (const file of files) {
					const route = routeOf(file);
					if (route && !dates.has(route)) dates.set(route, new Date(Number(time) * 1000).toISOString());
				}
			}
		} catch {}
	}
	return dates.get(decodeURIComponent(pathname));
}
