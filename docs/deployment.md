# Deployment

This stage is a verified application foundation, not a public marketing launch. Deployment was not requested or performed.

Use a Next.js 16 compatible Node host or Vercel, the Node version in `.nvmrc`, and pnpm from `packageManager`. Install with `pnpm install --frozen-lockfile`, build with `pnpm build`, run with `pnpm start`. Route handlers require a server runtime; do not use static export.

`NEXT_PUBLIC_SITE_URL` is optional during foundation work. Leave it empty locally. Set it to the approved HTTPS origin before release; no production domain is assumed. Without it, absolute metadata and sitemap entries are omitted. The foundation always emits noindex and disallows crawlers; removing those guards is a deliberate launch task after all content is verified.

Before launch, migrate every Readdy section and asset, replace scaffold pages and the generated favicon, review metadata, set the canonical origin, verify contact fields, implement real delivery plus durable abuse protection, run accessibility/performance checks, and then enable indexing. Health only confirms that the process can serve a response; it does not check external integrations.

Enquiry delivery is implemented through Resend, Cloudflare Turnstile and a shared Upstash Redis limiter. Both forms are editable; sending activates only after the server environment is configured. See [email setup](contact-email-setup.md). The recipient is configured only in the ignored local environment, and no email credentials or sender domain have been invented. No live delivery has been verified without those credentials.

Security headers set conservative browser defaults. CSP is deliberately deferred until actual script/resource requirements are known. Review dependency advisories, deployment permissions, runtime patches and rate limiting separately; scaffolding alone does not establish production security.
