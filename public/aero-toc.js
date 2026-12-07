(() => {
	const init = () => {
		const nav = document.querySelector('.right-sidebar starlight-toc nav');
		const list = nav && nav.querySelector(':scope > ul');
		if (!list || nav.dataset.aeroToc) return;
		nav.dataset.aeroToc = '1';

		const pill = document.createElement('span');
		pill.className = 'aero-toc-pill';
		const bar = document.createElement('span');
		bar.className = 'aero-toc-bar';
		for (const el of [pill, bar]) el.setAttribute('aria-hidden', 'true');
		nav.append(pill, bar);

		let shown = false;
		const place = () => {
			const link = nav.querySelector('a[aria-current="true"]');
			if (!link) { pill.classList.remove('is-on'); bar.classList.remove('is-on'); shown = false; return; }
			const box = nav.getBoundingClientRect();
			const r = link.getBoundingClientRect();
			const x = r.left - box.left;
			const y = r.top - box.top;
			for (const el of [pill, bar]) el.classList.toggle('is-instant', !shown);
			pill.style.width = `${r.width}px`;
			pill.style.height = `${r.height}px`;
			pill.style.transform = `translate(${x}px, ${y}px)`;
			bar.style.height = `${Math.max(12, r.height - 8)}px`;
			bar.style.transform = `translateY(${y + 4}px)`;
			if (!shown) { void pill.offsetWidth; shown = true; }
			for (const el of [pill, bar]) { el.classList.remove('is-instant'); el.classList.add('is-on'); }
		};

		const toc = nav.closest('starlight-toc');
		const links = [...list.querySelectorAll('a')];
		const last = links[links.length - 1];
		let locked = null;
		let unlock;
		const atBottom = () => {
			const doc = document.documentElement;
			return doc.scrollHeight > doc.clientHeight && window.scrollY + window.innerHeight >= doc.scrollHeight - 4;
		};
		const wanted = () => locked || (atBottom() ? last : null);
		const enforce = () => {
			const link = wanted();
			if (toc && link && link.getAttribute('aria-current') !== 'true') toc.current = link;
		};

		nav.addEventListener('click', (e) => {
			const link = e.target.closest('a');
			if (!link || !links.includes(link)) return;
			locked = link;
			clearTimeout(unlock);
			unlock = setTimeout(() => { locked = null; }, 1000);
			enforce();
		});

		let ticking = false;
		window.addEventListener('scroll', () => {
			if (locked) {
				clearTimeout(unlock);
				unlock = setTimeout(() => { locked = null; enforce(); }, 150);
			}
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(() => { ticking = false; enforce(); });
		}, { passive: true });

		const heading = nav.querySelector(':scope > h2');
		const root = document.documentElement;
		if (heading) {
			list.id ||= 'aero-toc-list';
			const toggle = document.createElement('button');
			toggle.type = 'button';
			toggle.className = 'aero-toc-toggle';
			toggle.setAttribute('aria-controls', list.id);
			toggle.innerHTML = `<span>${heading.textContent}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
			heading.replaceChildren(toggle);
			const sync = () => toggle.setAttribute('aria-expanded', String(!root.classList.contains('toc-folded')));
			sync();
			const still = matchMedia('(prefers-reduced-motion: reduce)');
			let anim;
			toggle.addEventListener('click', () => {
				const fold = !root.classList.contains('toc-folded');
				try { localStorage.setItem('aero-toc-folded', fold ? '1' : '0'); } catch {}
				anim?.cancel();
				if (fold) {
					const h = list.offsetHeight;
					root.classList.add('toc-folded');
					sync();
					if (still.matches) return;
					list.style.display = 'block';
					list.style.overflow = 'hidden';
					anim = list.animate([{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
					anim.onfinish = anim.oncancel = () => { list.style.display = ''; list.style.overflow = ''; };
				} else {
					root.classList.remove('toc-folded');
					sync();
					requestAnimationFrame(place);
					if (still.matches) return;
					const h = list.offsetHeight;
					list.style.overflow = 'hidden';
					anim = list.animate([{ height: '0px', opacity: 0 }, { height: `${h}px`, opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
					anim.onfinish = anim.oncancel = () => { list.style.overflow = ''; place(); };
				}
			});
		}

		new MutationObserver(() => { enforce(); place(); }).observe(list, { attributes: true, attributeFilter: ['aria-current'], subtree: true });
		window.addEventListener('resize', place);
		requestAnimationFrame(() => { enforce(); place(); });
	};

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
	else init();
})();
