# GDPR, ePrivacy and legal notice audit — Prismatica site and portal — 2 December 2026

Scope: the website and portal in this repository (Astro pages, sign-in portal, `scripts/auth-gateway.mjs`), measured
on the live deployment `prismatica-eta.vercel.app` (before) and on a local build of `asap/redesign` (after). The
backend (grobase BaaS behind `baas.tail10f2ea.ts.net`) was scanned from outside and read through this repository
only; its findings are listed for its owners at the end. Method and tools: [agent_qa_gdpr](https://github.com/Univers42/agent_qa_gdpr).
Grid with evidence per item: `gdpr-audit-2026-12-02.csv`.

## Status

**Not conforming: 3 items fail, 23 wait for facts, decisions or backend work.**

| | Items |
|---|---|
| Conforming (C) | 26 |
| Not conforming (NC) | 3 |
| Not applicable (NA) | 5 |
| Owed (OWED) | 23 |

Still failing: retention periods are not defined and nothing purges old data (A6, A7: backend and publisher), and 17
dependencies have published advisories (F8: maintainers). The owed items are facts only the publisher can give
(legal identity, DPO decision, providers and contracts), documents (record of processing, procedures) and end-to-end
tests of the rights flows that need a test account, which this audit did not create on the live site.

## Found and fixed in this repository

| Grid | Before (measured) | Fix |
|---|---|---|
| C7 | No legal notice on any page (`notice.mjs`) | `/legal/notice/` with every LCEN art. 1-1 item, linked from every page; unknown facts shown as `[To be confirmed: …]` from `src/data/legal.ts` |
| C1, B6 | Legal, auth and newsletter pages had no footer: no link to the policies or to the cookie choices (`consent.mjs`) | `LegalFooter` in the layout on every page without the site footer |
| B2-B7 | The consent banner asked for analytics, newsletter and marketing consent; no code reads those choices | Banner rendered only when `OPTIONAL_PURPOSES` is not empty (today it is empty: only exempt storage) |
| C6, C2 | The policy said all data stays on one machine and emails stay in Mailpit; no DPO statement | Policy names Vercel (hosting, proxy of sign-in and newsletter requests), Tailscale Funnel, the backend's email service, Cloudflare Turnstile when on, Google/GitHub sign-in, mail/calendar connectors, US transfers, sign-in location and alert emails, DPO statement; unverifiable "encryption at rest" turned into an owed fact |
| C2 | Four data categories had no legal basis | A basis for each |
| C4 | `prismatica-lang` stored on every page, not listed | Listed; CSRF key described precisely; the consent key nobody writes removed from the list |
| C3 | Newsletter form without information at collection (`forms.mjs`) | Who, why and a link to the policy under the form (en, es, ar) |
| E2 | Rights and deletion forms had no method: without the script, a GET put email and message in the URL (OWASP ZAP saw it) | `method="post"` on every personal-data form, pinned by a test |
| E2 | Seven gateway log lines printed full email addresses, one also the IP | `maskEmail()`: first letter, domain, short hash |
| E2 | Unsubscribe links carried `&email=` | Token only |

Tests: `tests/unit/gdpr/privacy-conformance.test.ts`, `tests/unit/auth/log-privacy.test.ts`; vitest 1284 passed,
astro check 0 errors, `verify-templates` passes. Accessibility of the changed pages: axe-core WCAG 2.1 AA, 0
violations on 8 pages at 1440 and 390 px.

## Measured

| Check | Tool | Live, before | Local build, after |
|---|---|---|---|
| Storage and third parties before any action | `consent.mjs`, 8 pages | 0 trackers, 0 third-party hosts; exempt keys only | same |
| Same, independent tool | EDPS Website Evidence Collector 5.0.0, 11 pages | 0 cookies, 0 beacons, 0 third-party hosts | not re-run (no request or storage added; `consent.mjs` confirms) |
| Banner | `consent.mjs` | refuse on first layer, same format, contrast 18.88:1; reopen link missing on 4 pages | no banner: nothing optional |
| Notices | `notice.mjs` | no legal notice; DPO missing; `prismatica-lang` not listed | all art. 13 topics; legal notice; all keys listed; facts owed |
| Forms | `forms.mjs` | newsletter without notice | all forms with notice |
| Transport and headers | `headers.mjs`, Mozilla Observatory, testssl.sh 3.2 | A+ (125), TLS 1.3, HSTS preload | unchanged (hosting configuration) |
| Passive web scan | OWASP ZAP baseline | 3 medium alert types, triaged in the grid (F12); PII in URL | PII-in-URL cause fixed |
| Code | gitleaks, osv-scanner, Semgrep privacy rules, Bearer | 12 secret leads, all public values; 17 vulnerable packages; 2 personal-email leads; data types: email, password, IP, geolocation, username | log lines masked |

Note on the live scan: on its first run, the OWASP ZAP spider filled and posted the newsletter form once with its
test address `zaproxy@example.com` (answer: 500) and sent the rights form by GET. The harness now disables spider
form submission. Check that no `zaproxy@example.com` row exists in the newsletter table. During the scans the Vercel
Security Checkpoint started challenging the scanning address; pages it answered were reported as not measured.

## Backend (read-only: for its owners)

Measured from outside on 2 December 2026 (`headers.mjs`, Mozilla Observatory, testssl.sh, ZAP baseline) and read
from this repository's calls.

| Grid | Finding | Fix |
|---|---|---|
| F12, F8 | `:8443` runs nginx 1.27.5, which ZAP lists with known vulnerabilities; `:443` shows nginx 1.28.2 | Update nginx; `server_tokens off;` |
| F1, F3 | `:8443` (the sign-in and newsletter API behind the Vercel rewrites): no HSTS, no `X-Content-Type-Options`, CSP with `unsafe-inline`; Observatory C (55) | `add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;` `add_header X-Content-Type-Options nosniff always;` a strict CSP for any HTML it serves |
| F2 | testssl: BREACH on `:8443` (HTTP compression) | Disable compression on responses that carry tokens |
| A6, A7 | No retention period or purge job for sessions, tokens, sign-in audit logs, newsletter records (stated in the policy) | Periods decided by the publisher; scheduled jobs; logs 6 to 12 months |
| D3 | Erasure must reach PostgreSQL, MongoDB, MinIO, backups and processors | An erasure test with a test account |
| B8, D2, D6 | Consent records, export and unsubscribe not exercised end to end | Tests with a test account and inbox |
| F6, F9, F10 | Row-level security review, log access and retention, encryption at rest and backups | Review and document |
| G1 | Email delivery provider (grobase `SMTP_*`) not named; Fly.io deployment config present (`deploy/fly`, region cdg) while the live rewrites go to the Tailscale host | Name the provider; confirm Fly.io is unused or list it |

## Owed by the publisher

Legal name and form, share capital, registered office, phone, RCS/RNE and SIREN, VAT number, director of
publication, Vercel's address and phone for the host section, a role address for privacy requests, the DPO decision,
retention periods, the email provider, the operator and country of the machine that runs the service, transfer
safeguards and art. 28 terms for each provider, the record of processing, a DPIA screening (sign-in monitoring with
location, mail and calendar connectors), the request and breach procedures, the people-directory default (E1).
Templates for each document are in agent_qa_gdpr `templates/`.
