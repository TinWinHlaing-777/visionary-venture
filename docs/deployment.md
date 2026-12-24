# Deploy to Vercel

The website is hosted in the existing `visionary-venture-official` Vercel project. Existing content and domain approval gates remain in place: metadata, `robots.txt` and response headers prevent indexing, and the sitemap stays empty. Portfolio and legal scaffolds still need review before the finished business site is launched.

## Connected project

| Setting           | Value                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| GitHub repository | [TinWinHlaing-777/visionary-venture](https://github.com/TinWinHlaing-777/visionary-venture)          |
| Vercel project    | [visionary-venture-official](https://vercel.com/tin-win-hlaings-projects/visionary-venture-official) |
| Website           | [visionary-venture-official.vercel.app](https://visionary-venture-official.vercel.app)               |
| Vercel team       | `tin-win-hlaings-projects`                                                                           |
| Production branch | `main`                                                                                               |
| Root directory    | Repository root (`.`)                                                                                |
| Framework/runtime | Next.js / Node.js 24.x                                                                               |

The Vercel project name differs from the GitHub repository name. This application's source and history live in `visionary-venture`. The separate `visionary-venture-official` starter repository is not the application source. Vercel's existing GitHub installation currently has restricted repository access and cannot connect to `visionary-venture`; automatic deployments from this application's Git pushes require that access to be configured first.

Until Git integration is configured, push verified changes to `visionary-venture` on `main`, then deploy the same checkout directly to the existing Vercel project:

```sh
vercel link --project visionary-venture-official --scope tin-win-hlaings-projects
vercel deploy --prod --scope tin-win-hlaings-projects
```

Verify `.vercel/project.json` identifies project `prj_hD5XYb0G7zaUMJCaSGFIKjP3LdUJ` in team `team_DCoPUAfiCIezZ2oeQKbWt9Ml` before deploying. This local link is ignored by Git. Use a current Vercel CLI if an older version cannot complete project linking.

## Import the repository

1. In [Vercel New Project](https://vercel.com/new), import `TinWinHlaing-777/visionary-venture` from GitHub.
2. Use the repository root (`.`) as the Root Directory and **Next.js** as the Framework Preset. The application already lives at the root.
3. Select **Node.js 24.x**. `package.json` restricts the runtime to Node 24; `.nvmrc` pins the local development version. Vercel manages the minor/patch release within that major.
4. Keep the Output Directory at the framework default. The committed [vercel.json](../vercel.json) supplies the install and build commands below. Remove any conflicting dashboard overrides.
5. Add any applicable environment variables from the table below, then deploy. A first preview can build with all application environment variables unset; the form stays editable with sending unavailable.
6. Confirm **main** is the Production Branch in the Git settings. Subsequent pushes to `main` can then create production deployments; other branches can create previews.

| Setting         | Repository configuration                          |
| --------------- | ------------------------------------------------- |
| Install command | `corepack pnpm install --frozen-lockfile`         |
| Build command   | `corepack pnpm build`                             |
| Package manager | `pnpm@12.21.0`, selected by `packageManager`      |
| Output          | Next.js default, with Node functions for the APIs |

Both commands invoke Corepack directly to use the pinned pnpm version instead of inferring a version from the lockfile format. Install development dependencies during the build; Tailwind, TypeScript and PostCSS need them. Do not set a production-only install command. Keep `pnpm-lock.yaml` and `pnpm-workspace.yaml` committed. There is no separate start command to configure on Vercel and no static export: `/api/contact` requires a Node runtime. Its 30-second function budget covers the sequential Turnstile, Redis and Resend call deadlines.

References: [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build), [package managers](https://vercel.com/docs/package-managers), [Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying).

## Environment variables

Set values in the Vercel project's environment settings. `.env.local` is ignored by Git and is never transferred by a Git import. `.env.example` contains names and empty credential fields, not a working production configuration. Redeploy after changing values; `NEXT_PUBLIC_SITE_URL` is read during the build.

| Variable                   | When and how to set it                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Optional for previews. For the approved production domain, use its exact HTTPS origin, with no path, query or credentials.       |
| `RESEND_API_KEY`           | Server-only Resend key permitted to send from your verified domain.                                                              |
| `CONTACT_EMAIL_FROM`       | One sender address on that verified domain. Resend's sandbox sender cannot activate a public form.                               |
| `CONTACT_EMAIL_TO`         | The inbox that should receive enquiries.                                                                                         |
| `CONTACT_ALLOWED_ORIGINS`  | Exact deployed HTTPS origins, comma-separated; add the `www` origin separately if used. Replace the example's localhost entries. |
| `UPSTASH_REDIS_REST_URL`   | HTTPS REST endpoint for the shared durable rate limiter.                                                                         |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only writable Redis REST token.                                                                                           |
| `TURNSTILE_SITE_KEY`       | Real Cloudflare Turnstile site key. Allow the deployed hostname in Cloudflare and use the `contact` action.                      |
| `TURNSTILE_SECRET_KEY`     | Matching server-only Turnstile secret. Test keys cannot activate a public form.                                                  |

Only `NEXT_PUBLIC_SITE_URL` has the public prefix. Keep all credentials server-only. The Turnstile site key is returned by the public configuration endpoint when sending is configured; secrets and recipient details are not returned.

Scope the approved domain and real delivery credentials to **Production**. Leave delivery settings unset in **Preview** unless you intentionally configure a separate test inbox, Redis database, real Turnstile keys and exact preview origin. Vercel's generated preview URLs are not implicitly trusted, and wildcard origins are not supported. Once Vercel assigns a URL, it can be configured explicitly if needed. Keep the canonical origin unset for previews rather than pointing preview pages at the production domain.

The full contact configuration must be valid before sending activates. An incomplete configuration or upstream failure never produces fake success. See [email setup](contact-email-setup.md) for provider setup and behavior. Automated tests mock delivery; a real email and inbox check is still required with your credentials.

## Verify the release

Run these checks using Node from `.nvmrc` before pushing:

```sh
corepack pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm format:check
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

After Vercel reports a successful deployment:

- Open the homepage, About, Services, Pricing, Insights and Contact on desktop and mobile. Check navigation, images and the custom-package enquiry flow.
- Check `/api/health` returns `200` and `{"status":"ok"}`. This confirms the route responds, not that email integrations work.
- With delivery settings unset, `/api/contact` must return `{"available":false,"siteKey":null}` and the form must not claim to send. With complete settings, submit an authorised test enquiry and confirm receipt in the configured inbox; an API success means provider acceptance only.
- Confirm `X-Robots-Tag: noindex, nofollow`, noindex metadata and the disallow rule in `/robots.txt` remain present. These are indexing controls, not access protection; use Vercel Deployment Protection if the review deployment must be private.
- Check the build logs show the pinned pnpm version and Node 24. If a deployment fails, correct configuration and redeploy the same commit or roll back to a known working deployment.

Before enabling search indexing, finish the outstanding content and domain review in [the content inventory](content-inventory.md), replace development scaffold content, and verify live contact delivery. Enabling indexing is a separate approved release change.

## Other Node hosts

Use a Next.js 16 compatible host, the Node version in `.nvmrc`, and pnpm from `packageManager`. Install with `corepack pnpm install --frozen-lockfile`, build with `pnpm build`, and serve with `pnpm start`. Keep the Node runtime for API routes and configure the same environment variables on the host.
