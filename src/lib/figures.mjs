const ARTICLES = '/src/content/articles/';
const SIZES = '(max-width: 50rem) calc(100vw - 2rem), 720px';

const element = (tag, className, children) => ({
	type: 'paragraph',
	data: { hName: tag, hProperties: className ? { class: className } : {} },
	children,
});

function figure(image) {
	const { title, ...rest } = image;
	const children = [{ ...rest, title: null, data: { ...image.data, hProperties: { ...image.data?.hProperties, layout: 'constrained', sizes: SIZES } } }];
	if (title) children.push(element('figcaption', undefined, [{ type: 'text', value: title }]));
	return element('figure', 'cr-figure', children);
}

const isBlank = (node) => node.type === 'break' || (node.type === 'text' && !node.value.trim());

const figuresPlugin = ({ fileURL }) => {
	const inArticle = decodeURIComponent(fileURL?.pathname ?? '').includes(ARTICLES);
	return {
		name: 'cleanroom-figures',
		paragraph(node) {
			if (node.data?.hName) return;
			const images = node.children.filter((child) => child.type === 'image');
			if (!images.length || !node.children.every((child) => child.type === 'image' || isBlank(child))) return;
			if (!inArticle && !images.some((image) => image.title)) return;
			const figures = images.map(figure);
			return figures.length > 1 ? element('div', 'cr-figures', figures) : figures[0];
		},
	};
};

export const figures = () => ({
	name: 'cleanroom-figures',
	hooks: {
		'astro:config:setup': ({ config }) => {
			config.markdown.processor.options.mdastPlugins.push(figuresPlugin);
		},
	},
});
