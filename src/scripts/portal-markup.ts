// Markup for the sign-in / create-account dialog. Built as a string because
// the dialog is created on demand from any page (scripts/portal.ts inserts it
// through the Trusted Types policy). Every id, name and data-* hook here is
// what portal.ts and its tests look up — restyle freely, rename nothing.

import { authConfig } from '../lib/auth-config';
import { loginApproveMarkup } from './portal-login-approve';
import { loginCodeMarkup } from './portal-login-code';
import { oauthMarkup } from './portal-oauth';
import type { PortalMode } from './portal';

// The ASAP mark: an A whose crossbar is the "one line". Decorative; the name is written beside it.
const LOGO = `<svg class="portal-brand__mark" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><path class="portal-brand__a" d="M21 104 L50 16 H70 L99 104 H80.5 L60 41.5 L39.5 104 Z"/><rect class="portal-brand__line" x="10" y="66" width="100" height="14" rx="7"/><circle class="portal-brand__line" cx="10" cy="73" r="9.5"/><circle class="portal-brand__line" cx="110" cy="73" r="9.5"/></svg>`;

const CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';

// One SVG; the slash shows once the password is visible (aria-pressed="true").
const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path class="portal-eye__slash" d="M4 20L20 4"/></svg>';

export const LOGIN_NOTE = 'Sign in with your ASAP account to open your workspace.';

const TICK = '<span class="portal-check" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.5 8.5l3 3 6-7"/></svg></span>';

// The story beside the form on wide screens. Each line is a capability the product has today.
const ASIDE = `
				<aside class="portal__aside" aria-label="About your ASAP account">
					<div class="portal__story" data-sky-quiet>
					<p class="portal__kicker">ASAP account</p>
					<p class="portal__aside-title">One account for your whole workspace.</p>
					<ul class="portal__points">
						<li>Pages, databases, whiteboard and messages in one place.</li>
						<li>Your data stays in its engine: ASAP reads and writes it in place.</li>
						<li>Agents ask before they act: a person approves what they propose.</li>
					</ul>
					<p class="portal__aside-text">A sign-in from an unknown browser can ask for your approval by email.</p>
					</div>
				</aside>`;

export function createPortalMarkup(mode: PortalMode): string {
	const quick = mode === 'connect';
	const requiresEmailVerification = authConfig.requireEmailVerification;
	const registerNote = requiresEmailVerification
		? 'Create an account with email verification before opening your workspace.'
		: 'Create a local development account and open your workspace.';
	return `
		<dialog id="portal" class="portal portal--${quick ? 'quick' : 'start'}" aria-labelledby="portal-title">
			<div class="portal__frame">
				<canvas class="portal-ribbon" data-portal-sky aria-hidden="true"></canvas>
				<div class="portal__card">
				<span class="portal__halo" aria-hidden="true"></span>
				<span class="portal__shine" aria-hidden="true"></span>
				<section class="portal__main" aria-label="Your account">
					<header class="portal__bar">
						<span class="portal-brand">${LOGO}<span>ASAP</span></span>
						<button class="portal__close" type="button" aria-label="Close" data-close-portal>${CLOSE}</button>
					</header>
					<div class="portal-login-area">
						<h2 id="portal-title" class="portal__title" data-auth-title>${quick ? 'Open your workspace' : 'Create your workspace'}</h2>
						<p class="portal-note" data-auth-note>${quick ? LOGIN_NOTE : registerNote}</p>
						<div class="portal-auth-switch" role="group" aria-label="Account mode">
							<button class="portal-auth-switch__button" type="button" data-auth-switch="register" aria-pressed="${quick ? 'false' : 'true'}">Create account</button>
							<button class="portal-auth-switch__button" type="button" data-auth-switch="login" aria-pressed="${quick ? 'true' : 'false'}">Sign in</button>
						</div>
						<form class="portal-login" method="post" novalidate>
							${oauthMarkup()}
							<div class="field-row portal-register-identity">
								<div class="field field--half portal-register-only">
									<label for="portal-username">Username <span class="field__required" aria-hidden="true">*</span></label>
									<input id="portal-username" name="username" type="text" autocomplete="username" placeholder="prism-user" minlength="3" maxlength="32" required />
									<p id="portal-username-inline-error" class="field-validation-message" data-validation-state="idle" aria-live="polite">Choose a unique username.</p>
								</div>
								<div class="field field--half">
									<label for="portal-email">Email <span class="field__required" aria-hidden="true">*</span></label>
									<input id="portal-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required />
									<p id="portal-email-inline-error" class="field-validation-message" data-validation-state="idle" aria-live="polite">Work or personal email.</p>
								</div>
							</div>
							<div class="field">
								<div class="field__head">
									<label for="portal-password">Password <span class="field__required" aria-hidden="true">*</span></label>
									<button class="portal-link-action portal-forgot" type="button" data-portal-action="forgot-password">Forgot password?</button>
								</div>
								<div class="input-with-button">
									<input id="portal-password" name="password" type="password" autocomplete="current-password" placeholder="At least 8 characters" minlength="8" required />
									<button class="portal-eye" type="button" data-password-toggle aria-label="Show password" aria-pressed="false">${EYE}</button>
								</div>
								<p id="portal-password-inline-error" class="field-validation-message" data-validation-state="idle" aria-live="polite">Min 8 chars with upper, lower, digit, and symbol.</p>
								<div class="portal-register-only" data-password-strength-container></div>
							</div>
							<div class="field portal-register-only">
								<label for="portal-confirm-password">Confirm password <span class="field__required" aria-hidden="true">*</span></label>
								<div class="input-with-button">
									<input id="portal-confirm-password" name="confirmPassword" type="password" autocomplete="new-password" placeholder="Type it again" minlength="8" required />
									<button class="portal-eye" type="button" data-password-toggle aria-label="Show password" aria-pressed="false">${EYE}</button>
								</div>
								<p id="portal-confirm-inline-error" class="field-validation-message" data-validation-state="idle" aria-live="polite">Passwords must match.</p>
							</div>
							<div class="portal-consents portal-register-only">
								<label class="checkbox-label" for="portal-terms-consent">
									<input id="portal-terms-consent" name="termsConsent" type="checkbox" required />${TICK}
									<span>I agree to the <a href="/legal/terms/" target="_blank" rel="noopener">Terms</a> and <a href="/legal/privacy-policy/" target="_blank" rel="noopener">Privacy Policy</a> <span class="field__required" aria-hidden="true">*</span></span>
								</label>
								<label class="checkbox-label${requiresEmailVerification ? '' : ' is-hidden'}" for="portal-email-verification-consent">
									<input id="portal-email-verification-consent" name="emailVerificationConsent" type="checkbox" ${requiresEmailVerification ? 'checked required' : ''} />${TICK}
									<span>Send me an email verification link to activate my workspace <span class="field__required" aria-hidden="true">*</span></span>
								</label>
								<label class="checkbox-label" for="portal-newsletter-consent">
									<input id="portal-newsletter-consent" name="newsletterConsent" type="checkbox" />${TICK}
									<span>Email me product release news (optional)</span>
								</label>
							</div>
							<div class="portal-turnstile-wrapper" data-turnstile-slot>
								<input type="hidden" name="turnstileToken" data-turnstile-token />
							</div>
							<output class="portal-form-error" aria-live="assertive" role="alert" hidden></output>
							<button class="portal-link-action" type="button" data-resend-verification hidden>Send a new link</button>
							<button class="portal-cta" type="submit" data-auth-submit>${quick ? 'Sign in' : 'Create workspace account'}</button>
						</form>
						${loginCodeMarkup()}
						${loginApproveMarkup()}
					</div>
				</section>
				</div>${ASIDE}
			</div>
		</dialog>
	`;
}
