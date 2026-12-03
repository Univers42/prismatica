/* The sign-in dialog's background: ASAP's "one line" drawn as a silk ribbon. Thin lines share one
   path and twist around it, one brighter line runs in the middle, and a point of light travels
   along it. Our own drawing: Canvas 2D, no library, no request.
   It stops when the dialog closes, when the tab is hidden, and under reduced motion or the site's
   "pause motion" switch (one still frame is drawn then). Areas marked [data-sky-quiet] are kept
   dark so the text on them keeps its contrast: their soft-edged rectangles are drawn once on a
   second canvas and erased from every frame. A slow machine gets fewer lines, not a stutter. */

import { motionOff } from './portal-motion';

const SPAN = 1.16; // the path runs a little past both edges
const PULSE_RADIUS = 54;
const QUIET_MARGIN = 26; // kept dark around a quiet area, in CSS pixels
const QUIET_FEATHER = 44;
const OFFSTAGE = 20000; // the mask keeps the shadows only; the rectangles are drawn this far left

function smoothstep(from: number, to: number, x: number): number {
	const k = Math.min(1, Math.max(0, (x - from) / (to - from)));
	return k * k * (3 - 2 * k);
}

function ribbonGradient(ctx: CanvasRenderingContext2D, width: number, stops: ReadonlyArray<readonly [number, string]>): CanvasGradient {
	const gradient = ctx.createLinearGradient(0, 0, width, 0);
	for (const [offset, colour] of stops) gradient.addColorStop(offset, colour);
	return gradient;
}

/** Starts the ribbon on the dialog's canvas. Returns the function that stops it. */
export function mountPortalSky(portal: HTMLElement): () => void {
	const canvas = portal.querySelector<HTMLCanvasElement>('canvas[data-portal-sky]');
	// No observer means no layout to draw into (unit tests, very old browsers): leave the canvas empty.
	if (!canvas || typeof ResizeObserver === 'undefined') return () => {};
	const ctx = canvas.getContext('2d');
	if (!ctx) return () => {};

	let lines = 56;
	let step = 12;
	let width = 0;
	let height = 0;
	let raf = 0;
	let time = 11;
	let last = 0;
	let frames = 0;
	let slowFrames = 0;
	let stopped = false;
	let quiet: HTMLCanvasElement | null = null;
	let silk: CanvasGradient | null = null;
	let core: CanvasGradient | null = null;
	const aim = { x: 0.6, y: 0.5 };
	const pointer = { x: 0.6, y: 0.5 };
	const xs: number[] = [];
	const centre: number[] = [];
	const spread: number[] = [];
	const twist: number[] = [];

	const running = (): boolean => !stopped && !document.hidden && !motionOff();

	// One path for the whole ribbon, sampled once per frame; every line is an offset of it. On a
	// wide dialog it crosses behind the frosted form, dips under the story and rises to the right;
	// on a phone it stays low, in the part of the screen a short step leaves free.
	const pathAt = (u: number): number => {
		if (width >= 900) return 0.3 + 0.5 * smoothstep(0, 0.62, u) - 0.2 * smoothstep(0.64, 1.1, u);
		if (width >= 560) return 0.2 + 0.56 * smoothstep(0, 1, u);
		return 0.86 - 0.14 * smoothstep(0, 1, u);
	};

	const sample = (): void => {
		const count = Math.ceil((width * SPAN) / step) + 1;
		xs.length = centre.length = spread.length = twist.length = count;
		for (let k = 0; k < count; k++) {
			const u = -0.08 + (k / (count - 1)) * SPAN;
			const path = pathAt(u);
			const bend = (pointer.y - 0.5) * height * 0.12 * Math.exp(-((u - pointer.x) ** 2) / 0.05);
			xs[k] = u * width;
			centre[k] = height * path + height * 0.045 * Math.sin(u * 4.4 + time * 0.31) + bend;
			spread[k] = height * (0.05 + 0.1 * (0.5 + 0.5 * Math.sin(u * 3.1 - time * 0.27 + 1.3)));
			twist[k] = Math.cos(u * 5.6 - time * 0.42);
		}
	};

	const strokeLine = (offset: number, phase: number): void => {
		ctx.beginPath();
		for (let k = 0; k < xs.length; k++) {
			const y = centre[k] + offset * spread[k] * twist[k] + (phase < 0 ? 0 : Math.sin(k * 0.09 + phase * 0.7 + time * 0.6) * height * 0.0035);
			if (k === 0) ctx.moveTo(xs[k], y);
			else ctx.lineTo(xs[k], y);
		}
		ctx.stroke();
	};

	const draw = (): void => {
		if (!width || !height || !silk || !core) return;
		const started = performance.now();
		sample();
		ctx.globalCompositeOperation = 'source-over';
		ctx.clearRect(0, 0, width, height);
		ctx.globalCompositeOperation = 'lighter';
		ctx.lineWidth = 1;
		ctx.strokeStyle = silk;
		for (let i = 0; i < lines; i++) {
			const offset = (i / (lines - 1)) * 2 - 1;
			ctx.globalAlpha = 0.045 + 0.26 * (1 - Math.abs(offset)) ** 1.3;
			strokeLine(offset, i);
		}
		// The one line: a soft glow, then the line itself.
		ctx.strokeStyle = core;
		for (const [lineWidth, alpha] of [[7, 0.08], [1.6, 0.9]] as const) {
			ctx.lineWidth = lineWidth;
			ctx.globalAlpha = alpha;
			strokeLine(0, -1);
		}
		// A point of light travelling along it.
		const progress = ((time * 0.085) % 1.35) - 0.12;
		const at = Math.max(0, Math.min(xs.length - 1, Math.round(((progress + 0.08) / SPAN) * (xs.length - 1))));
		const pulse = ctx.createRadialGradient(xs[at], centre[at], 0, xs[at], centre[at], PULSE_RADIUS);
		pulse.addColorStop(0, 'rgba(255,255,255,.85)');
		pulse.addColorStop(0.12, 'rgba(176,192,255,.5)');
		pulse.addColorStop(1, 'rgba(35,64,200,0)');
		ctx.globalAlpha = 1;
		ctx.fillStyle = pulse;
		ctx.fillRect(xs[at] - PULSE_RADIUS, centre[at] - PULSE_RADIUS, PULSE_RADIUS * 2, PULSE_RADIUS * 2);
		// Keep the text areas dark.
		if (quiet) {
			ctx.globalCompositeOperation = 'destination-out';
			ctx.drawImage(quiet, 0, 0, width, height);
		}
		ctx.globalCompositeOperation = 'source-over';
		frames += 1;
		if (frames <= 90 && performance.now() - started > 9) slowFrames += 1;
		if (slowFrames > 20 && lines > 26) {
			lines = 26;
			step = 18;
		}
	};

	// The quiet areas as a mask the size of the canvas. A canvas shadow is the one soft-edged
	// rectangle every browser draws; it is too slow per frame, so it is drawn here, once per layout.
	const measure = (): void => {
		quiet = null;
		const box = canvas.getBoundingClientRect();
		const areas = [...portal.querySelectorAll<HTMLElement>('[data-sky-quiet]')].map((element) => element.getBoundingClientRect()).filter((rect) => rect.width > 0 && rect.height > 0);
		if (areas.length === 0 || !width) return;
		const sheet = document.createElement('canvas');
		sheet.width = canvas.width;
		sheet.height = canvas.height;
		const pen = sheet.getContext('2d');
		if (!pen) return;
		const ratio = canvas.width / width;
		pen.shadowColor = 'rgba(0,0,0,.95)';
		pen.shadowBlur = QUIET_FEATHER * ratio;
		pen.shadowOffsetX = OFFSTAGE;
		for (const rect of areas) {
			pen.fillRect((rect.left - box.left - QUIET_MARGIN) * ratio - OFFSTAGE, (rect.top - box.top - QUIET_MARGIN) * ratio, (rect.width + QUIET_MARGIN * 2) * ratio, (rect.height + QUIET_MARGIN * 2) * ratio);
		}
		quiet = sheet;
	};

	// The story slides into place after the dialog opens; measure again once it has landed.
	const settle = globalThis.setTimeout(() => {
		measure();
		if (!raf) draw();
	}, 1400);

	const resize = (): void => {
		const box = canvas.getBoundingClientRect();
		const ratio = Math.min(1.5, globalThis.devicePixelRatio || 1);
		width = box.width;
		height = box.height;
		if (!width || !height) return;
		canvas.width = Math.round(width * ratio);
		canvas.height = Math.round(height * ratio);
		ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
		silk = ribbonGradient(ctx, width, [[0, 'rgba(47,82,230,0)'], [0.1, 'rgba(47,82,230,1)'], [0.5, 'rgba(120,145,255,1)'], [0.82, 'rgba(214,221,255,1)'], [1, 'rgba(214,221,255,0)']]);
		core = ribbonGradient(ctx, width, [[0, 'rgba(142,162,255,0)'], [0.25, 'rgba(176,192,255,.85)'], [0.7, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]);
		measure();
		if (!raf) draw();
	};

	const frame = (now: number): void => {
		raf = 0;
		if (!canvas.isConnected) {
			stop();
			return;
		}
		time += (last ? Math.min(50, now - last) : 16) / 1000;
		last = now;
		pointer.x += (aim.x - pointer.x) * 0.035;
		pointer.y += (aim.y - pointer.y) * 0.035;
		draw();
		if (running()) raf = requestAnimationFrame(frame);
	};

	const kick = (): void => {
		if (raf || !running()) return;
		last = 0;
		raf = requestAnimationFrame(frame);
	};

	const halt = (): void => {
		cancelAnimationFrame(raf);
		raf = 0;
	};

	const sync = (): void => {
		if (running()) {
			kick();
		} else {
			halt();
			draw();
		}
	};

	const onPointer = (event: PointerEvent): void => {
		if (event.pointerType !== 'mouse') return;
		const box = canvas.getBoundingClientRect();
		aim.x = (event.clientX - box.left) / Math.max(1, box.width);
		aim.y = (event.clientY - box.top) / Math.max(1, box.height);
	};

	const sizes = new ResizeObserver(resize);
	const pause = new MutationObserver(sync);
	const motionQuery = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

	function stop(): void {
		if (stopped) return;
		stopped = true;
		halt();
		clearTimeout(settle);
		sizes.disconnect();
		pause.disconnect();
		document.removeEventListener('visibilitychange', sync);
		motionQuery?.removeEventListener('change', sync);
		portal.removeEventListener('pointermove', onPointer);
	}

	sizes.observe(canvas);
	pause.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
	document.addEventListener('visibilitychange', sync);
	motionQuery?.addEventListener('change', sync);
	portal.addEventListener('pointermove', onPointer, { passive: true });
	portal.addEventListener('close', stop, { once: true });
	resize();
	requestAnimationFrame(() => canvas.classList.add('is-on'));
	kick();
	return stop;
}
