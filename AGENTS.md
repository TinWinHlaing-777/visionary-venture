<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project conventions

- This checkout is the application root. Never introduce a nested `frontend`, `client`, `web` or duplicate project folder.
- The foundation is verified; the navbar, homepage hero, Our Approach and Consulting Services sections now follow supplied screenshots. Preserve every original Readdy section, word, asset, link and interaction during further migration. No fabricated testimonials, business details, projects, package prices or claims. Consult `docs/content-inventory.md` first.
- Use Server Components for routes and static presentation. Add `"use client"` only for browser interaction, form state or animation. Never import server-only helpers into client modules. Never barrel-export server helpers from feature entry points.
- Dependency direction is app → features → shared components/lib. Shared UI must never depend on features. Prefer direct `@/` imports; avoid circular imports and unnecessary barrels.
- Keep copy and structured data in `src/content`, site settings in `src/config`, feature logic in `src/features`, and shared UI in `src/components`. Unverified future features stay empty until implemented.
- Use typed props and domain models, strict TypeScript, and unknown plus narrowing for external input. Do not suppress type/lint errors or add `any`.
- CSS-first Tailwind v4 tokens live in `src/styles/tokens.css` and `src/app/globals.css`. Respect accessible contrast, keyboard focus, 44px touch controls and reduced motion. Use next/image with stable dimensions and next/font.
- Keep section entrances consistent with shared `Reveal` (built into `SectionContainer`); use its `li` variant for ordered step cards. Preserve server-rendered readable content and skip entrance motion for reduced-motion users. Do not hide sections behind JavaScript or add nested reveal layers by default.
- PascalCase component filenames; keep conventional shadcn UI filenames lowercase. Hooks/utilities use camelCase, routes kebab-case. Compose small components instead of building excessive conditional APIs.
- Use pnpm exclusively and the versions in `.nvmrc`/`packageManager`. Commit `pnpm-lock.yaml` with dependency changes; use frozen installs in CI. Add integrations only for actual implemented requirements. Do not use unrestricted upgrades during feature work.
- Contact fields are editable as authorized on 2026-11-25. Live submission requires the implemented email provider, verified fields, durable rate limiting and spam protection to be configured. Never fake successful delivery or log private messages. Secrets remain server-only and ignored.
- Before delivery run lint, typecheck, formatting, relevant unit/component tests, build and affected browser tests. Use semantic queries and observable behavior. Never claim checks passed without executing them.
- Do not remove noindex guards (metadata, robots and X-Robots-Tag) until the content and domain are approved for launch. No deployment is part of the initialization task.
