// The site's navigation: one source for the header, the menu panels, the footer columns, the phone menu and the
// site map page. "mark" on a link: 'dev' = In development, 'plan' = Planned, 'ext' = leaves the site. No mark means
// Available, or simply a page.
import { counts } from './extensions';

export type NavMark = 'dev' | 'plan' | 'ext';
export type NavLink = { label: string; href: string; mark?: NavMark };
export type NavCard = { href: string; img?: string; stat?: string; kicker: string; title: string; text: string; cta?: boolean };
export type NavMenu = { id: string; label: string; href: string; big: NavLink[]; cols: { heading: string; links: NavLink[] }[]; card: NavCard };

export const GITHUB_URL = 'https://github.com/Univers42';
export const LINKEDIN_URL = 'https://www.linkedin.com/groups/42835490/';

/** RGAA: the conformance state shown on every page, linked to the accessibility statement. Change it only after an audit. */
export const A11Y_STATUS = 'not compliant (audit in progress)';

export const MARK_LABEL: Record<Exclude<NavMark, 'ext'>, string> = { dev: 'In development', plan: 'Planned' };

/** Where "Sign in" and "Get early access" point. Real pages, so they work without script; with script they open the account dialog. */
export const SIGN_IN_HREF = '/signin/';
export const CREATE_ACCOUNT_HREF = '/signin/#create';

export const NAV: NavMenu[] = [
	{
		id: 'product',
		label: 'Product',
		href: '/product/',
		big: [
			{ label: 'Product overview', href: '/product/' },
			{ label: 'Workspace', href: '/product/#workspace' },
			{ label: 'Pages', href: '/product/#pages' },
			{ label: 'Databases', href: '/product/#databases' },
			{ label: 'Knowledge graph', href: '/product/#graph' },
			{ label: 'Whiteboard', href: '/product/#whiteboard' },
			{ label: 'Messaging', href: '/product/#messaging' },
		],
		cols: [
			{ heading: 'Everyday', links: [{ label: 'Command bar and shortcuts', href: '/#speed' }, { label: 'Tasks', href: '/product/#more' }, { label: 'Import', href: '/product/#more' }, { label: 'Themes', href: '/product/#more' }, { label: 'On a phone', href: '/product/#more', mark: 'dev' }] },
			{ heading: 'Coming', links: [{ label: 'Mail and Calendar', href: '/product/#coming', mark: 'dev' }, { label: 'Video rooms', href: '/product/#coming', mark: 'dev' }] },
		],
		card: { href: '/#videos', img: '/asap/site/img/tour-poster.jpg', kicker: 'Video · 2:22', title: 'Product tour', text: 'Databases, graph, whiteboard, permissions, agents and calendar, recorded in the running product.' },
	},
	{
		id: 'platform',
		label: 'Platform',
		href: '/platform/',
		big: [
			{ label: 'Platform overview', href: '/platform/' },
			{ label: 'Data engines', href: '/platform/#engines' },
			{ label: 'Permissions', href: '/platform/#permissions' },
			{ label: 'Your machines', href: '/platform/#machines' },
			{ label: 'Architecture', href: '/platform/#architecture' },
		],
		cols: [
			{ heading: 'Proof', links: [{ label: 'Conformance results', href: '/platform/#engines' }, { label: 'Measured speed', href: '/platform/#numbers' }, { label: 'How we test', href: '/developers/#tests' }] },
			{ heading: 'For builders', links: [{ label: 'Tokens and keys', href: '/platform/#access' }, { label: 'MCP server', href: '/agents/#mcp' }, { label: 'Documentation', href: '/developers/#docs' }] },
		],
		card: { href: '/platform/#engines', stat: '76 / 0', kicker: 'Checked 1 December 2026', title: 'Engine checks passed / failed', text: 'The same battery, run against seven data sources before we call any of them available.' },
	},
	{
		id: 'agents',
		label: 'Agents',
		href: '/agents/',
		big: [
			{ label: 'Agents overview', href: '/agents/' },
			{ label: 'The built-in team', href: '/agents/#team' },
			{ label: 'Approval before every write', href: '/agents/#approval' },
			{ label: 'Memory you approve', href: '/agents/#memory' },
			{ label: 'Skills you write', href: '/agents/#skills' },
		],
		cols: [
			{ heading: 'Connect', links: [{ label: 'MCP server', href: '/agents/#mcp' }, { label: 'Your own model key', href: '/agents/#models' }] },
			{ heading: 'Coming', links: [{ label: 'Agents across other systems', href: '/agents/#planned', mark: 'plan' }] },
		],
		card: { href: '/agents/#team', img: '/asap/site/img/ui-assistant.jpg', kicker: 'In the workspace today', title: 'They propose. You decide.', text: 'Nothing an agent changes is saved until a person approves it.' },
	},
	{
		id: 'extensions',
		label: 'Extensions',
		href: '/extensions/',
		big: [
			{ label: 'All extensions', href: '/extensions/' },
			{ label: 'Databases and APIs', href: '/extensions/?cat=data#market' },
			{ label: 'Built in', href: '/extensions/?cat=built#market' },
			{ label: 'Google', href: '/extensions/?cat=google#market' },
			{ label: 'Work tools', href: '/extensions/?cat=work#market' },
		],
		cols: [
			{ heading: 'By status', links: [{ label: 'Available', href: '/extensions/?st=ok#market' }, { label: 'In development', href: '/extensions/?st=dev#market', mark: 'dev' }, { label: 'Planned', href: '/extensions/?st=plan#market', mark: 'plan' }] },
			{ heading: 'How it works', links: [{ label: 'What the labels mean', href: '/extensions/#labels' }, { label: 'How an engine is checked', href: '/platform/#engines' }] },
		],
		card: { href: '/extensions/', stat: `${counts.total}`, kicker: 'Extensions listed', title: `${counts.ok} available today`, text: `${counts.dev} in development and ${counts.plan} planned. Each one carries its real status.` },
	},
	{
		id: 'developers',
		label: 'Developers',
		href: '/developers/',
		big: [
			{ label: 'Developers overview', href: '/developers/' },
			{ label: 'Documentation', href: '/developers/#docs' },
			{ label: 'Architecture', href: '/developers/#architecture' },
			{ label: 'Testing', href: '/developers/#tests' },
			{ label: 'Source code', href: '/developers/#source' },
		],
		cols: [
			{ heading: 'Start here', links: [{ label: 'Getting started', href: '/developers/#docs' }, { label: 'Supported engines', href: '/platform/#engines' }, { label: 'Security model', href: '/developers/#docs' }] },
			{ heading: 'Access', links: [{ label: 'Tokens and keys', href: '/platform/#access' }, { label: 'MCP server', href: '/agents/#mcp' }] },
		],
		card: { href: '/developers/#tests', stat: '326', kicker: 'Counted in the public code', title: 'Browser test files', text: 'Plus 229 tests in the agent service and a conformance battery for every engine.' },
	},
	{
		id: 'company',
		label: 'Company',
		href: '/company/',
		big: [
			{ label: 'About ASAP', href: '/company/' },
			{ label: 'Team', href: '/company/#team' },
			{ label: 'How we label claims', href: '/company/#claims' },
			{ label: 'Changelog', href: '/company/#changelog' },
			{ label: 'Contact', href: '/company/#contact' },
		],
		cols: [
			{ heading: 'Legal', links: [{ label: 'Privacy notice', href: '/legal/privacy-policy/' }, { label: 'Legal notice', href: '/legal/notice/' }, { label: 'Storage on your device', href: '/legal/cookies/' }, { label: 'Your data rights', href: '/legal/data-rights/' }, { label: 'Terms of service', href: '/legal/terms/' }] },
			{ heading: 'Follow', links: [{ label: 'GitHub', href: 'https://github.com/Univers42', mark: 'ext' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/groups/42835490/', mark: 'ext' }] },
		],
		card: { href: '/signin/#create', stat: 'Early access', kicker: 'Opening to a few teams first', title: 'Tell us which tools you use.', text: 'We will show you what ASAP does with them.', cta: true },
	},
];

/** The legal links of the footer and the site map (GDPR art. 12-13, LCEN art. 1-1: one click away from every page). */
export const LEGAL_NAV: NavLink[] = [
	{ label: 'Privacy notice', href: '/legal/privacy-policy/' },
	{ label: 'Legal notice', href: '/legal/notice/' },
	{ label: 'Cookies and storage', href: '/legal/cookies/' },
	{ label: 'Your data rights', href: '/legal/data-rights/' },
	{ label: 'Terms of service', href: '/legal/terms/' },
];
