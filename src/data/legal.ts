export const POLICY_VERSION = '1.3.0';
export const POLICY_LAST_UPDATED = '2026-12-02';

/** Consent choices are asked again after this many months (CNIL guidance: 6 months). */
export const CONSENT_MAX_AGE_MONTHS = 6;

/**
 * Optional purposes that need consent before anything is stored or loaded (ePrivacy art. 5(3), French LIL
 * art. 82). Empty: the site only stores what the CNIL exempts (sign-in, security, preferences you set), so no
 * consent banner is shown. Add a purpose here only together with the script it gates; the banner and the
 * "Cookie settings" control come back when this list is not empty.
 */
export const OPTIONAL_PURPOSES: readonly ('analytics' | 'newsletter' | 'marketing')[] = [];

// Legal facts come from the publisher's registration documents. Until they are given, each one is a visible
// placeholder (GDPR art. 13(1)(a), LCEN art. 1-1); see docs/gdpr-audit-2026-12-02.md for the list of what is owed.
const OWED = (what: string): string => `[To be confirmed: ${what}]`;

export const DATA_CONTROLLER = {
	name: `Prismatica, published by ${OWED('legal name and legal form of the publisher')}`,
	// The address that answers privacy requests today. To be replaced by a role address of the publisher.
	email: 'dev.pro.photo@gmail.com',
	dpo: OWED('name and contact of the data protection officer, or the statement that none is designated after the GDPR art. 37 assessment'),
} as const;

/** Mentions légales (LCEN art. 1-1, law 2004-575 as amended in 2024). */
export const LEGAL_NOTICE = {
	publisher: OWED('company name and legal form'),
	shareCapital: OWED('amount, for a company'),
	address: OWED('registered office address'),
	phone: OWED('phone number'),
	registration: OWED('RCS or RNE registration and SIREN number'),
	vat: OWED('intra-community VAT number, if any'),
	director: OWED('name and role of the director of publication'),
	// The site is served by Vercel (vercel.json, *.vercel.app). Its address and phone come from Vercel's own notice.
	host: { name: 'Vercel Inc.', address: OWED('address of Vercel Inc.'), phone: OWED('phone number of Vercel Inc.') },
	serviceHost: OWED('who operates the machine that runs the sign-in service and the workspace, and in which country'),
	mailProvider: OWED('name and country of the email delivery service used by the backend'),
	transferSafeguards: OWED("each provider's EU-US Data Privacy Framework certification or the standard contractual clauses in its data processing agreement"),
	encryptionAtRest: OWED('whether the databases and backups are encrypted at rest'),
} as const;

export const LEGAL_LINKS = [
	{ href: '/legal/privacy-policy/', label: 'Privacy Policy' },
	{ href: '/legal/terms/', label: 'Terms of Service' },
	{ href: '/legal/cookies/', label: 'Cookie Policy' },
	{ href: '/legal/data-rights/', label: 'Data Rights' },
	{ href: '/legal/notice/', label: 'Legal Notice' },
] as const;

export const CONSENT_STORAGE_KEY = 'prismatica-consent-v1';
export const CSRF_STORAGE_KEY = 'prismatica-csrf-token-v1';
