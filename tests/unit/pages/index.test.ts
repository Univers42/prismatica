import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

const read = (file: string): string => fs.readFileSync(path.join(process.cwd(), file), 'utf-8');

describe('Home page (ASAP)', () => {
	const page = read('src/pages/index.astro');

	it('renders in the ASAP shell as the home page', () => {
		expect(page).toContain("import AsapLayout from '../layouts/AsapLayout.astro'");
		expect(page).toMatch(/<AsapLayout page="home"/);
	});

	it('defines each in-page anchor the header, footer and command bar jump to exactly once', () => {
		for (const id of ['top', 'speed', 'videos', 'agents', 'extensions', 'trust', 'cta', 'loop']) {
			expect(page.split(`id="${id}"`).length - 1, `id="${id}"`).toBe(1);
		}
	});

	it('points every video link at a file that exists, with its text description', () => {
		const links = [...page.matchAll(/<a class="vid[^"]*" href="([^"]+)"[^>]*data-tx="([a-z]+)"/g)];
		expect(links.length).toBeGreaterThan(0);
		for (const [, href, tx] of links) {
			expect(fs.existsSync(path.join(process.cwd(), 'public', href ?? '')), href).toBe(true);
			expect(fs.existsSync(path.join(process.cwd(), 'public/asap/motion/media/text', `${tx}.vtt`)), tx).toBe(true);
		}
	});
});

describe('ASAP shell', () => {
	const layout = read('src/layouts/AsapLayout.astro');

	it('serves the runtime it loads', () => {
		for (const [, src] of layout.matchAll(/src="(\/asap\/[^"]+)"/g)) {
			expect(fs.existsSync(path.join(process.cwd(), 'public', src ?? '')), src).toBe(true);
		}
	});

	it('carries the build marker the deploy job waits for', () => {
		expect(layout).toContain('<meta name="prismatica-build" content={buildSha}>');
	});
});
