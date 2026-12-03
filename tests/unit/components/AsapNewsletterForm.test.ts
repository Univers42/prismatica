import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';

const form = fs.readFileSync(path.join(process.cwd(), 'src/components/asap/NewsletterForm.astro'), 'utf-8');

describe('ASAP newsletter form (GDPR art. 7 and 13)', () => {
	it('posts the address in the body, never in a URL', () => {
		expect(form).toMatch(/<form[^>]*method="post"/);
		expect(form).toContain("method: 'POST'");
		expect(form).not.toMatch(/[?&]email=/);
	});

	it('asks for consent with its own unticked, required box', () => {
		const box = form.match(/<input type="checkbox"[^>]*>/)?.[0] ?? '';
		expect(box).toContain('name="newsletter_consent"');
		expect(box).toContain('required');
		expect(box).not.toContain('checked');
		expect(form).toContain('if (!consent.checked)');
	});

	it('tells the visitor, where the address is collected, the purpose, the legal basis and where the rest is', () => {
		expect(form).toContain('Legal basis: your consent');
		expect(form).toContain('href="/legal/privacy-policy/#newsletter"');
		expect(form).toContain('href="/legal/data-rights/"');
	});

	it('sends a fresh anti-abuse token with every request', () => {
		expect(form).toContain('data-turnstile-slot');
		expect(form).toContain('turnstileToken: token.value');
		expect(form).toContain('resetTurnstile(form)');
	});
});
