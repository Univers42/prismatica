// GDPR / ePrivacy / LCEN contracts found by the audit of 2 December 2026 (docs/gdpr-audit-2026-12-02.md).
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { DATA_CONTROLLER, LEGAL_NOTICE, OPTIONAL_PURPOSES } from '../../../src/data/legal';

const read = (file: string): string => fs.readFileSync(path.resolve(process.cwd(), file), 'utf-8');

describe('Legal notice (LCEN art. 1-1)', () => {
	const page = read('src/pages/legal/notice.astro');

	it('exists and names every item the law asks for', () => {
		expect(page).toContain('<h1>Legal Notice</h1>');
		for (const field of ['publisher', 'shareCapital', 'address', 'registration', 'vat', 'director', 'serviceHost']) {
			expect(page).toContain(`{LEGAL_NOTICE.${field}}`);
		}
		expect(page).toContain('{LEGAL_NOTICE.host.name}');
		expect(page).toContain('{LEGAL_NOTICE.host.address}');
		expect(page).toContain('{LEGAL_NOTICE.host.phone}');
	});

	it('uses data tables with row headers and a caption', () => {
		expect(page.match(/<th scope="row">/g)?.length).toBeGreaterThanOrEqual(11);
		expect(page.match(/<caption/g)?.length).toBe(2);
	});

	it('shows unknown facts as visible placeholders, never as invented values', () => {
		for (const value of [LEGAL_NOTICE.publisher, LEGAL_NOTICE.address, LEGAL_NOTICE.director, DATA_CONTROLLER.dpo]) {
			expect(value).toMatch(/^\[To be confirmed: .+\]$|\[To be confirmed: /);
		}
	});
});

describe('Consent (ePrivacy art. 5(3), LIL art. 82)', () => {
	const layout = read('src/layouts/Layout.astro');

	it('renders the consent banner only when an optional purpose exists', () => {
		expect(layout).toContain('{OPTIONAL_PURPOSES.length > 0 && <ConsentBanner />}');
		expect(OPTIONAL_PURPOSES).toEqual([]);
	});

	it('lists every local storage key the site writes in the cookie policy', () => {
		const cookies = read('src/pages/legal/cookies.astro');
		for (const key of ['prismatica-theme', 'prismatica-motion-paused', 'prismatica-lang', '{CSRF_STORAGE_KEY}', 'prismatica_refresh']) {
			expect(cookies).toContain(key);
		}
	});
});

describe('Legal links on every page (GDPR art. 12-13, LCEN)', () => {
	it('puts the legal footer on every page except those with the full site footer', () => {
		const layout = read('src/layouts/Layout.astro');
		expect(layout).toContain('legalFooter = true');
		expect(layout).toContain('{legalFooter && <LegalFooter locale={activeLocale} />}');
		const footer = read('src/components/gdpr/LegalFooter.astro');
		for (const href of ['/legal/privacy-policy/', '/legal/cookies/', '/legal/data-rights/', '/legal/terms/', '/legal/notice/']) {
			expect(footer).toContain(`href: '${href}'`);
		}
		// Pages in the ASAP shell: its footer writes every link of LEGAL_NAV.
		expect(read('src/layouts/AsapLayout.astro')).toContain('<Footer page={page} />');
		expect(read('src/components/asap/Footer.astro')).toContain('{LEGAL_NAV.map(');
		const nav = read('src/data/asap/nav.ts');
		for (const href of ['/legal/privacy-policy/', '/legal/cookies/', '/legal/data-rights/', '/legal/terms/', '/legal/notice/']) {
			expect(nav).toContain(`href: '${href}'`);
		}
		for (const page of ['src/pages/index.astro', 'src/pages/404.astro', 'src/pages/signin.astro']) {
			expect(read(page)).toContain('<AsapLayout');
		}
	});
});

describe('Personal data never travels in a URL', () => {
	it('declares method="post" on every form that collects personal data', () => {
		// Walk src/ on disk: CI runs in a container without git.
		const files = (fs.readdirSync(path.resolve(process.cwd(), 'src'), { recursive: true }) as string[]).map((f) => path.join('src', f)).filter((f) => /\.(astro|ts)$/.test(f));
		const offenders: string[] = [];
		for (const file of files) {
			for (const tag of read(file).match(/<form\b[^>]*>/g) ?? []) {
				// The consent preferences form only holds checkboxes for categories, no personal data.
				if (tag.includes('data-consent-form')) continue;
				if (!/method="post"/.test(tag)) offenders.push(`${file}: ${tag}`);
			}
		}
		expect(offenders).toEqual([]);
	});
});

describe('Email links carry no address', () => {
	it('unsubscribe links hold only the token, never the email (it would land in server logs and history)', () => {
		const dir = path.resolve(process.cwd(), 'src/email-templates');
		for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.html'))) {
			const html = fs.readFileSync(path.join(dir, file), 'utf-8');
			expect(html, file).not.toMatch(/href="[^"]*[?&]email=/);
		}
	});
});
