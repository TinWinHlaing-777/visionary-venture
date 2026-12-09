# Enquiry email setup

The homepage and Contact form are editable. The Node route `/api/contact` delivers the nine source fields, consent, page source, selected service/package context and complete custom brief through Resend. The configured owner inbox receives the email; Reply-To is the customer address. Only a successful Resend response with an email ID produces a success message. Provider acceptance does not prove delivery into the inbox.

## Configuration

Put these values in ignored `.env.local` for local development and the hosting provider's server environment for production. Never prefix credentials with `NEXT_PUBLIC_` or commit them. The requested recipient has already been saved locally; it is not exposed by the public configuration response. `.env.example` lists the complete configuration.

- `RESEND_API_KEY`: a Resend API key permitted to send from your sender domain.
- `CONTACT_EMAIL_TO`: the inbox receiving customer requirements.
- `CONTACT_EMAIL_FROM`: one sender email address on a domain verified in Resend. The code supplies the Visionary Venture display name.
- `CONTACT_ALLOWED_ORIGINS`: comma-separated exact origins, such as `https://your-domain.com`. Add `https://www.your-domain.com` separately if used. HTTP is accepted only for localhost development.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`: a shared Redis REST database and writable token. The atomic limiter stores counters and keyed hashes, with expiry; it never stores enquiry text or plain customer email addresses.
- `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile keys. Add the website's hostnames in the Turnstile settings. Use the action `contact`; the server checks action and hostname on every token.

Restart the local server after environment changes, or apply the environment and redeploy on your chosen host. The browser reads only `available` and the public Turnstile site key from an uncached GET `/api/contact`. Fields remain editable when setup is missing; sending remains unavailable until the complete configuration is valid. No account or deployment was created as part of implementation.

## Testing before choosing a domain

[Resend's sandbox sender](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain) `onboarding@resend.dev` can send only to the email address registered to the Resend account. Use it only for localhost testing with the matching recipient and a Resend key. The application refuses to activate this sender for a public origin. A public website needs a [verified sending domain](https://resend.com/docs/dashboard/domains/introduction).

Turnstile and the shared limiter are still required for local email delivery. Real Turnstile keys can allow localhost while developing. Cloudflare dummy testing keys are rejected when a public origin is configured. The tests mock service responses; they never send customer data or claim to have verified a real inbox.

## Submission behavior

Client and server validate the same nine-field contract. Native fields remain editable without JavaScript, but verification and sending require JavaScript. Native form fallback uses POST, so personal fields cannot become a query string. Errors are linked to controls and focus moves to the first invalid field. The counter follows editing. While sending, controls are disabled to prevent duplicate clicks. Failures keep entered details and reset verification. Success resets the form only after provider acceptance. No private fields are persisted to browser storage or logged.

The handler requires same-origin JSON, an allowlisted origin, bounded streamed input, valid consent and an empty honeypot. It verifies Turnstile on the server, including the `contact` action and request hostname, then executes an atomic Redis script: three verified attempts per email per 15 minutes and 100 per hour globally, plus one-use token protection. Keys expire; no in-process rate-limit fallback exists. A protection outage fails closed. These are application defaults, not a guarantee against every abuse pattern. Resend idempotency keys stay stable for retries of unchanged input, reducing duplicate sends when responses are lost.

External calls have deadlines. Safe generic errors are returned for provider failures, and 429 includes Retry-After. The customer address is never used as the From address. Email bodies are plain text, so customer input cannot inject HTML. Neither secrets nor upstream error payloads are returned to visitors. No automatic customer confirmation email is sent.

References: [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email), [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys), [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [Upstash REST API](https://upstash.com/docs/redis/features/restapi).

## Verification and release scope

Automated coverage checks validation, consent, origin/media/body guards, missing setup, verification failures, hostname/action mismatches, rate limits, token replay, provider rejection, limiter outages, email contents, Reply-To, idempotency and secret isolation. Browser tests cover editing, counter updates, validation focus, pending state, failure retention, retry, success and native fallback. Configured sending is tested with service mocks; live delivery still requires your account credentials and sender setup.

This change does not deploy the site or remove existing noindex guards. Domain selection and content approval are separate release work.
