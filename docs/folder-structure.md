# Generated folder structure

Actual tracked-intended source files and reserved directories. Local `.env.local` also exists and is ignored. Generated build/dependency/test output is excluded. Empty future directories use `.gitkeep`; no fake business modules are created. `favicon.ico` is retained instead of inventing `icon.png`. Theme/provider/hooks/parallax files and business-section components will be added when a real implementation calls for them.

```text
Visionary_Venture_Offical_Webpage/
├── .env.example
├── .gitignore
├── .npmrc
├── .nvmrc
├── .prettierignore
├── .prettierrc.json
├── AGENTS.md
├── components.json
├── docs/
│   ├── architecture.md
│   ├── content-inventory.md
│   ├── dependencies.md
│   ├── deployment.md
│   ├── design-system.md
│   ├── development-guide.md
│   ├── folder-structure.md
│   └── verification.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── playwright.config.ts
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.mjs
├── public/
│   ├── file.svg
│   ├── fonts/
│   │   └── .gitkeep
│   ├── globe.svg
│   ├── icons/
│   │   └── .gitkeep
│   ├── images/
│   │   ├── backgrounds/
│   │   │   └── .gitkeep
│   │   ├── brand/
│   │   │   └── .gitkeep
│   │   ├── case-studies/
│   │   │   └── .gitkeep
│   │   ├── hero/
│   │   │   └── .gitkeep
│   │   ├── placeholders/
│   │   │   └── .gitkeep
│   │   ├── portfolio/
│   │   │   └── .gitkeep
│   │   ├── services/
│   │   │   └── .gitkeep
│   │   └── testimonials/
│   │       └── .gitkeep
│   ├── models/
│   │   └── .gitkeep
│   ├── next.svg
│   ├── vercel.svg
│   ├── videos/
│   │   └── .gitkeep
│   └── window.svg
├── README.md
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── about/
│   │   │   │   └── page.tsx
│   │   │   ├── contact/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── portfolio/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── pricing/
│   │   │   │   └── page.tsx
│   │   │   └── services/
│   │   │       └── page.tsx
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   └── health/
│   │   │       └── route.ts
│   │   ├── error.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── animations/
│   │   │   ├── FadeIn.tsx
│   │   │   ├── MotionProvider.tsx
│   │   │   ├── Reveal.tsx
│   │   │   └── StaggerContainer.tsx
│   │   ├── common/
│   │   │   ├── BrandLogo.tsx
│   │   │   ├── CTAButton.tsx
│   │   │   ├── DevelopmentPlaceholder.tsx
│   │   │   ├── ResponsiveImage.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   └── SkipToContent.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── MainContainer.tsx
│   │   │   ├── MobileNavbar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── SectionContainer.tsx
│   │   ├── providers/
│   │   │   └── .gitkeep
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── sheet.tsx
│   │       ├── skeleton.tsx
│   │       └── textarea.tsx
│   ├── config/
│   │   ├── design-tokens.ts
│   │   ├── navigation.ts
│   │   ├── seo.ts
│   │   └── site.ts
│   ├── content/
│   │   ├── about.ts
│   │   ├── contact.ts
│   │   ├── faq.ts
│   │   ├── home.ts
│   │   ├── portfolio.ts
│   │   ├── pricing.ts
│   │   ├── services.ts
│   │   ├── site-content.ts
│   │   └── testimonials.ts
│   ├── features/
│   │   ├── about/
│   │   │   └── components/
│   │   │       └── .gitkeep
│   │   ├── contact/
│   │   │   ├── components/
│   │   │   │   ├── ContactForm.tsx
│   │   │   │   └── ContactSection.tsx
│   │   │   ├── schemas/
│   │   │   │   └── contact.schema.ts
│   │   │   └── server/
│   │   │       └── submitContact.ts
│   │   ├── faq/
│   │   │   └── components/
│   │   │       └── .gitkeep
│   │   ├── home/
│   │   │   └── components/
│   │   │       └── HeroSection.tsx
│   │   ├── portfolio/
│   │   │   ├── components/
│   │   │   │   └── .gitkeep
│   │   │   └── types/
│   │   │       └── .gitkeep
│   │   ├── pricing/
│   │   │   ├── components/
│   │   │   │   └── .gitkeep
│   │   │   └── types/
│   │   │       └── .gitkeep
│   │   ├── services/
│   │   │   ├── components/
│   │   │   │   └── .gitkeep
│   │   │   └── types/
│   │   │       └── .gitkeep
│   │   └── testimonials/
│   │       └── components/
│   │           └── .gitkeep
│   ├── hooks/
│   │   └── .gitkeep
│   ├── lib/
│   │   ├── email/
│   │   │   └── email.service.ts
│   │   ├── env.ts
│   │   ├── metadata.ts
│   │   ├── server/
│   │   │   └── readJsonBody.ts
│   │   ├── utils.ts
│   │   └── validations/
│   │       └── .gitkeep
│   ├── styles/
│   │   ├── animations.css
│   │   ├── tokens.css
│   │   └── typography.css
│   ├── test/
│   │   └── setup.ts
│   └── types/
│       ├── common.ts
│       ├── content.ts
│       └── navigation.ts
├── tests/
│   ├── components/
│   │   └── foundation.test.tsx
│   ├── e2e/
│   │   └── home.spec.ts
│   └── unit/
│       ├── contact.route.test.ts
│       ├── contact.schema.test.ts
│       └── env.test.ts
├── tsconfig.json
└── vitest.config.ts
```
