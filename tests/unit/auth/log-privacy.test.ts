// Log lines must not carry full email addresses or IP addresses (GDPR art. 5(1)(c); audit of 2 December 2026).
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { maskEmail } from '../../../scripts/auth/identity.mjs';

describe('maskEmail', () => {
	it('keeps the first letter, the domain and a stable short hash', () => {
		const masked = maskEmail(' Ines@Arlet.test ');
		expect(masked).toMatch(/^i\*\*\*@arlet\.test#[0-9a-f]{8}$/);
		expect(maskEmail('ines@arlet.test')).toBe(masked);
		expect(masked).not.toContain('ines@');
	});

	it('never throws on bad input', () => {
		expect(maskEmail('')).toBe('[no valid address]');
		expect(maskEmail(undefined)).toBe('[no valid address]');
	});
});

describe('auth gateway log lines', () => {
	const source = fs.readFileSync(path.resolve(process.cwd(), 'scripts/auth-gateway.mjs'), 'utf-8');
	const logLines = source.split('\n').filter((line) => /console\.(log|info|warn|error)\(/.test(line));

	it('print no raw email address', () => {
		expect(logLines.filter((line) => /\$\{(email|payload\.email|body\.email)\}/.test(line))).toEqual([]);
	});

	it('print no client IP address', () => {
		expect(logLines.filter((line) => /\$\{[^}]*ipAddress[^}]*\}/.test(line))).toEqual([]);
	});
});
