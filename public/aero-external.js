(() => {
	const mark = (root) => {
		const links = root.matches?.('a[href]') ? [root] : root.querySelectorAll?.('a[href]') || [];
		for (const a of links) {
			if (a.hasAttribute('target')) continue;
			let url;
			try { url = new URL(a.getAttribute('href'), location.href); } catch { continue; }
			if (!/^https?:$/.test(url.protocol) || url.origin === location.origin) continue;
			a.target = '_blank';
			const rel = new Set(a.rel.split(/\s+/).filter(Boolean));
			rel.add('noopener');
			a.rel = [...rel].join(' ');
		}
	};

	const init = () => {
		mark(document.body);
		new MutationObserver((records) => {
			for (const r of records) for (const n of r.addedNodes) if (n.nodeType === 1) mark(n);
		}).observe(document.body, { childList: true, subtree: true });
	};

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
	else init();
})();
