/* Motion for the sign-in dialog, on top of what the stylesheet animates by itself:
   - the card's height follows its content instead of jumping (mode switch, a step, an error);
   - on a mode switch the rows that stay glide to their new place (FLIP);
   - what appears (a field, a step, a message, the provider buttons) fades in, row after row.
   Nothing here changes state or focus. It does nothing under reduced motion, under the site's
   "pause motion" switch, or where the Web Animations API or ResizeObserver are missing. */

const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const MOVERS = ':scope > *, :scope > form > *, :scope > form > .field-row > *';
const SWITCHES = '[data-auth-switch], [data-portal-action="forgot-password"]';

export function motionOff(): boolean {
	return document.documentElement.classList.contains('motion-paused') || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

function shown(element: Element): element is HTMLElement {
	return element instanceof HTMLElement && element.offsetParent !== null;
}

// Offset inside the parent, so a row and the form around it can both move without adding up.
function offsetInParent(element: HTMLElement): number {
	return element.getBoundingClientRect().top - (element.parentElement?.getBoundingClientRect().top ?? 0);
}

function enter(elements: HTMLElement[]): void {
	elements.forEach((element, index) => {
		element.animate(
			[{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
			{ duration: 460, delay: 30 + index * 35, easing: EASE, fill: 'backwards' },
		);
	});
}

export function bindPortalMotion(portal: HTMLElement): void {
	const card = portal.querySelector<HTMLElement>('.portal__card');
	const area = portal.querySelector<HTMLElement>('.portal-login-area');
	if (!card || !area || typeof ResizeObserver === 'undefined' || typeof card.animate !== 'function') return;

	const movers = (): HTMLElement[] => [...area.querySelectorAll(MOVERS)].filter(shown);

	// Rows that stay: remember where they were, then let them travel from there.
	const onSwitch = (event: Event): void => {
		if (motionOff() || !(event.target instanceof Element) || !event.target.closest(SWITCHES)) return;
		const before = new Map(movers().map((element) => [element, offsetInParent(element)] as const));
		requestAnimationFrame(() => {
			for (const element of movers()) {
				const was = before.get(element);
				if (was === undefined) continue;
				const delta = was - offsetInParent(element);
				if (Math.abs(delta) > 1) element.animate([{ transform: `translateY(${delta}px)` }, { transform: 'none' }], { duration: 460, easing: EASE });
			}
		});
	};

	// What appears: anything that just lost its hidden attribute. A step brings its rows one by one.
	const reveal = new MutationObserver((records) => {
		if (motionOff()) return;
		const fresh = new Set<HTMLElement>();
		for (const { target, oldValue } of records) {
			if (!(target instanceof HTMLElement) || oldValue === null || !shown(target) || target.hidden) continue;
			if (target.matches('form, section')) [...target.children].filter(shown).forEach((row) => fresh.add(row));
			else fresh.add(target);
		}
		enter([...fresh]);
	});

	// The card's height: animate from the last height to the new one.
	let height = card.offsetHeight;
	let width = card.offsetWidth;
	let morphing = false;
	const sizes = new ResizeObserver(() => {
		if (morphing) return;
		const from = height;
		const resized = card.offsetWidth !== width;
		height = card.offsetHeight;
		width = card.offsetWidth;
		if (resized || motionOff() || !from || Math.abs(height - from) < 4) return;
		morphing = true;
		card.classList.add('is-morphing');
		const morph = card.animate([{ height: `${from}px` }, { height: `${height}px` }], { duration: 420, easing: EASE });
		const settle = (): void => {
			morphing = false;
			card.classList.remove('is-morphing');
			height = card.offsetHeight;
		};
		morph.addEventListener('finish', settle);
		morph.addEventListener('cancel', settle);
	});

	portal.addEventListener('click', onSwitch, true);
	reveal.observe(area, { attributes: true, attributeFilter: ['hidden'], attributeOldValue: true, subtree: true });
	sizes.observe(card);
	portal.addEventListener('close', () => {
		reveal.disconnect();
		sizes.disconnect();
	}, { once: true });
}
