# Visionary Venture

Visionary Venture is a responsive digital business consultancy website built with Next.js, TypeScript, and Tailwind CSS, featuring consulting services, package comparisons, a custom-package builder, insights, accessible navigation, and an enquiry form with server-side validation.

[Live website](https://visionary-venture-official.vercel.app) · [GitHub repository](https://github.com/TinWinHlaing-777/visionary-venture) · [Vercel project](https://vercel.com/tin-win-hlaings-projects/visionary-venture-official)

The deployed website remains under content review, with search indexing disabled. Live enquiry delivery requires the provider configuration described below.

Production-oriented Next.js foundation for the official Visionary Venture website, with the navbar, homepage hero, Our Approach, Consulting Services, Who We Work With, Consulting Process, homepage Pricing, Our Principles, FAQ, homepage Contact and shared footer implemented from supplied design references. The About, Services and Pricing pages are also migrated from their complete supplied references. Pricing presents successive package sections with expanded service explanations, comparison and a custom-package selector. Other website sections remain pending; this is not a public-launch state. Implementation notes: [hero](docs/hero-reference.md), [approach](docs/approach-reference.md), [services](docs/services-reference.md), [audience](docs/audience-reference.md), [consulting process](docs/process-reference.md), [pricing](docs/pricing-reference.md), [principles](docs/principles-reference.md), [FAQ](docs/faq-reference.md) and [homepage Contact](docs/contact-reference.md) and [shared footer](docs/footer-reference.md) and [About page](docs/about-reference.md).

## Start

Prerequisites: Node **24.22.3** (see `.nvmrc`), pnpm **12.21.0**, and a modern browser. Corepack selects the pinned package manager from `package.json`.

```sh
nvm install
nvm use
corepack enable
corepack prepare pnpm@12.21.0 --activate
pnpm install --frozen-lockfile
cp .env.example .env.local # only when .env.local does not already exist
pnpm dev
```

Open http://localhost:3000. If an older pnpm/Node binary is selected, run `nvm use` first. The parent folder's existing spelling, `Visionary_Venture_Offical_Webpage`, is intentionally preserved. All application files live directly in it.

## Stack

Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS v4 with PostCSS, Radix-backed shadcn primitives, Lucide, Motion, React Hook Form and Zod. ESLint, Prettier, Vitest, Testing Library and Playwright provide quality checks. Exact direct versions are in [package.json](package.json), with all resolved dependencies in [pnpm-lock.yaml](pnpm-lock.yaml). See [dependency inventory](docs/dependencies.md).

## Commands

| Command                              | Purpose                                                     |
| ------------------------------------ | ----------------------------------------------------------- |
| `pnpm dev`                           | Turbopack development server                                |
| `pnpm build`                         | Production build and Next.js type checking                  |
| `pnpm start`                         | Serve the production build                                  |
| `pnpm lint`                          | Next.js/TypeScript/React/accessibility lint rules           |
| `pnpm typecheck`                     | Generate route types, then strict TypeScript checks         |
| `pnpm format` / `pnpm format:check`  | Format/check with Tailwind class sorting                    |
| `pnpm test` / `pnpm test:watch`      | Unit/component tests once or in watch mode                  |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Desktop/mobile Chromium browser tests or interactive runner |

Before browser tests, run `pnpm exec playwright install chromium` and `pnpm build`. The suite starts its own production server on port 3100 and refuses to reuse another process. Run production locally with `pnpm build && pnpm start`.

## Organization and decisions

- `src/app`: server-rendered route composition, layouts, metadata and handlers. Only `(marketing)/page.tsx` owns the homepage.
- `src/features`: feature-specific logic; contact schema and server entry points remain separate.
- `src/components`: reusable layout, UI, accessible navigation and opt-in animation wrappers.
- `src/content`: typed copy/data; unverified collections are empty.
- `src/config`, `src/lib`, `src/styles`, `src/types`: configuration, infrastructure, tokens and shared contracts.
- `public`: organized image/icon/font/video/model locations. `tests`: unit/component/browser tests. `docs`: architecture and migration guidance.

See [actual complete tree](docs/folder-structure.md) and [architecture](docs/architecture.md). Future section implementations, hooks, providers and parallax are deliberately deferred instead of populated with filler. No theme switch is required; next-themes is installed per the brief but not mounted. Existing sections use small shared `Reveal` client boundaries with Motion's mini API; content stays server-composed and visible without JavaScript, and reduced-motion settings skip entrances. Conventional static generation is used instead of the starter's Cache Components/Partial Prefetching defaults: portfolio routes are generated only from verified projects, and unknown slugs return a real HTTP 404.

## Environment and release state

Vercel hosts this website in the existing [visionary-venture-official project](https://vercel.com/tin-win-hlaings-projects/visionary-venture-official), using the repository root, Next.js preset and Node 24.x. [vercel.json](vercel.json) configures a frozen install and build using the pinned pnpm through Corepack. No application environment variables are required for a preview build. Follow the [Vercel deployment guide](docs/deployment.md) for direct deployment, Git integration access, domain configuration, live contact delivery and deployment checks. Indexing stays disabled until content and domain approval.

Email delivery uses server-only Resend, Turnstile and Upstash settings documented in [email setup](docs/contact-email-setup.md). Fields stay editable while sending remains unavailable until configured. The optional `NEXT_PUBLIC_SITE_URL` controls the canonical origin: leave it blank until the approved production HTTPS origin is known. Invalid supplied origins fail validation. No canonical URL or absolute social-image URL is emitted without it. The foundation remains noindex through metadata, robots and response headers; the sitemap is empty until the explicit indexing gate is changed.

The homepage and standalone Contact page share an editable nine-field enquiry form. Client and server validation, consent, same-origin JSON, server-verified Turnstile, a durable atomic Redis limiter and Resend delivery are implemented. Only provider acceptance reports success; failures retain customer input. Package/service context and full custom briefs are included in the email. No live delivery has been verified without credentials. `.env.local` is ignored, while `.env.example` documents configuration. See [email setup](docs/contact-email-setup.md) for local testing before choosing a domain.

Resend is integrated through its HTTP API without a new SDK dependency. No GSAP, Zustand, React Query or Three.js integration is installed. The original Readdy preview could not be read during setup. No original marketing content or business details were fabricated. The favicon displays the existing approved Visionary Venture logo. shadcn's registry timed out from this host, so its documented manual setup was used; see [development guide](docs/development-guide.md) for provenance and version compatibility.

## Documentation

[Architecture](docs/architecture.md) · [Design system](docs/design-system.md) · [Content inventory](docs/content-inventory.md) · [Development](docs/development-guide.md) · [Deployment](docs/deployment.md) · [Verification](docs/verification.md) · [Agent conventions](AGENTS.md)

## Next stage

The foundation and the migrated homepage sections through Contact and the shared footer are verified. Capture the remaining original Readdy desktop and mobile sections, inventory every word, asset, field and link, then migrate them feature by feature with exact content preservation. Do not publish the remaining development scaffolds as the finished business site.
