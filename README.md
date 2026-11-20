# Visionary Venture

Production-oriented Next.js foundation for the official Visionary Venture website. This stage provides architecture, tooling and a minimal development scaffold. The complete Readdy design is intentionally pending; this is not a public-launch state.

## Start

Prerequisites: Node **24.22.3** (Apple Silicon runtime installed under nvm on this machine), pnpm **12.21.0**, and a modern browser. The setup used the existing Xcode Git executable directly because the system Git shim asks for the pending Xcode license; see the verification report for the environment details.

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

See [actual complete tree](docs/folder-structure.md) and [architecture](docs/architecture.md). Future section implementations, hooks, providers and parallax are deliberately deferred instead of populated with filler. No theme switch is required; next-themes is installed per the brief but not mounted. Motion providers are used only around animated subtrees, so the home scaffold does not ship animation code. Conventional static generation is used instead of the starter's Cache Components/Partial Prefetching defaults: portfolio routes are generated only from verified projects, and unknown slugs return a real HTTP 404.

## Environment and release state

No secret or email provider is required. The only consumed variable is optional `NEXT_PUBLIC_SITE_URL`: leave it blank until the approved production HTTPS origin is known. Invalid supplied origins fail validation. No canonical URL or absolute social-image URL is emitted without it. The foundation remains noindex through metadata, robots and response headers; the sitemap is empty until the explicit indexing gate is changed.

The contact UI is disabled and provisional. The endpoint validates bounded JSON and returns **503**, never fake delivery success. Real email, durable rate limiting, spam protection, final field verification and final submission UX must be implemented together before activation. Future server-only examples are `RESEND_API_KEY`, `CONTACT_EMAIL_TO` and `CONTACT_EMAIL_FROM`; do not add them until the integration exists. `.env.local` is ignored, while `.env.example` is safe to commit.

No GSAP, Resend, Zustand, React Query or Three.js integration is installed. The original Readdy preview could not be read during setup. No original marketing content or business details were fabricated. The generated Next.js favicon remains a development asset pending approved artwork. shadcn's registry timed out from this host, so its documented manual setup was used; see [development guide](docs/development-guide.md) for provenance and version compatibility.

## Documentation

[Architecture](docs/architecture.md) · [Design system](docs/design-system.md) · [Content inventory](docs/content-inventory.md) · [Development](docs/development-guide.md) · [Deployment](docs/deployment.md) · [Verification](docs/verification.md) · [Agent conventions](AGENTS.md)

## Next stage

Inspect/capture the original Readdy desktop and mobile experience, inventory every section, word, asset, field and link, then migrate it feature by feature with exact content preservation. Implement the complete website design only after the project foundation has been verified. Do not publish the development scaffold as the finished business site.
