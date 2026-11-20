# Development guide

Use the Node version in `.nvmrc` and the exact pnpm version in `packageManager`. Run `nvm install && nvm use`, then `corepack enable` and `corepack prepare pnpm@12.21.0 --activate` if pnpm is not already available. No npm or Yarn lockfiles belong here.

Install with `pnpm install --frozen-lockfile`. Start with `pnpm dev`. Run `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, `pnpm test`, `pnpm test:e2e`, and `pnpm build` before delivery. `pnpm exec playwright install chromium` installs the browser used by the end-to-end suite. Browser tests start a production server automatically.

Use PascalCase component filenames, camelCase utilities and hooks, kebab-case routes, typed props and `@/` imports. Server Components are the default. Keep business copy in content modules. Avoid unused abstractions; future feature directories intentionally contain no fake implementation.

Assets: use descriptive kebab-case filenames, record source/license and dimensions, preserve approved originals, and use `next/image` with explicit dimensions or a sized fill container and responsive `sizes`. Do not preload below-the-fold images. Videos and models have dedicated directories and should be added only after a performance review.

The shadcn 4.23.0 CLI was invoked but could not connect to `ui.shadcn.com` from this host. The foundation uses its documented manual configuration and adapted Radix primitives for Button, Input, Textarea, Label, Sheet and Skeleton. Other primitives are intentionally deferred until needed. `components.json` uses the compatible new-york style and Tailwind v4 CSS variables. Review registry changes before applying later CLI additions. Keep the local `cn` helper; do not introduce a second class-merging implementation.

TypeScript 6.0.3 is the newest compatible minor for the current TypeScript ESLint parser (`<6.1`). ESLint 9.39.5 is retained because Next's React/import/accessibility plugins do not yet accept ESLint 10. The registry marks ESLint 9 deprecated; reassess the ecosystem together during upgrades. There are no peer mismatches. Core Next.js, React and all direct dependencies are pinned, with transitive versions captured in the pnpm lockfile.

Tests use role-based queries and observable behavior. Cover validation boundaries, navigation keyboard behavior, API rejection paths and responsive layouts. Avoid tests tied to CSS class strings. See `docs/verification.md` for the actual setup results and environment limits.
