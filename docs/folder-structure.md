# Generated folder structure

Actual tracked-intended source files and reserved directories. Local `.env.local` also exists and is ignored. Generated build/dependency/test output is excluded. Empty future directories use `.gitkeep`; no fake business modules are created. `icon.svg` displays the approved brand logo as the favicon. Theme/provider/hooks/parallax files and business-section components will be added when a real implementation calls for them.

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
│   ├── about-reference.md
│   ├── approach-reference.md
│   ├── architecture.md
│   ├── audience-reference.md
│   ├── contact-reference.md
│   ├── contact-email-setup.md
│   ├── content-inventory.md
│   ├── dependencies.md
│   ├── deployment.md
│   ├── design-system.md
│   ├── development-guide.md
│   ├── faq-reference.md
│   ├── folder-structure.md
│   ├── footer-reference.md
│   ├── hero-reference.md
│   ├── insights-reference.md
│   ├── motion-reference.md
│   ├── pricing-reference.md
│   ├── principles-reference.md
│   ├── process-reference.md
│   ├── services-reference.md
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
│   │   ├── .gitkeep
│   │   ├── Geist-OFL.txt
│   │   └── Geist-Variable.woff2
│   ├── globe.svg
│   ├── icons/
│   │   └── .gitkeep
│   ├── images/
│   │   ├── about/
│   │   │   ├── minimalist-interior.jpg
│   │   │   └── tin-win-hlaing.webp
│   │   ├── backgrounds/
│   │   │   └── .gitkeep
│   │   ├── brand/
│   │   │   ├── .gitkeep
│   │   │   ├── visionary-venture-logo-on-white.png
│   │   │   └── visionary-venture-logo.png
│   │   ├── case-studies/
│   │   │   └── .gitkeep
│   │   ├── hero/
│   │   │   ├── .gitkeep
│   │   │   └── abstract-architecture.png
│   │   ├── home/
│   │   │   ├── retail-fabrics-packaging.jpg
│   │   │   └── strategy-planning-desk.jpg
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
│   │   │   ├── insights/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── portfolio/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── pricing/
│   │   │   │   └── page.tsx
│   │   │   ├── privacy/
│   │   │   │   └── page.tsx
│   │   │   ├── services/
│   │   │   │   └── page.tsx
│   │   │   └── terms/
│   │   │       └── page.tsx
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   └── health/
│   │   │       └── route.ts
│   │   ├── error.tsx
│   │   ├── icon.svg
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── animations/
│   │   │   ├── FadeIn.tsx
│   │   │   ├── MotionProvider.tsx
│   │   │   ├── motionSettings.ts
│   │   │   ├── Reveal.tsx
│   │   │   └── StaggerContainer.tsx
│   │   ├── common/
│   │   │   ├── BrandLogo.tsx
│   │   │   ├── CTAButton.tsx
│   │   │   ├── DevelopmentPlaceholder.tsx
│   │   │   ├── EditorialHeading.module.css
│   │   │   ├── EditorialHeading.tsx
│   │   │   ├── EditorialProse.module.css
│   │   │   ├── EditorialProse.tsx
│   │   │   ├── FAQItem.module.css
│   │   │   ├── FAQItem.tsx
│   │   │   ├── ImageCarousel.module.css
│   │   │   ├── ImageCarousel.tsx
│   │   │   ├── NextStepSection.module.css
│   │   │   ├── NextStepSection.tsx
│   │   │   ├── NumberedColumns.module.css
│   │   │   ├── NumberedColumns.tsx
│   │   │   ├── PageHero.module.css
│   │   │   ├── PageHero.tsx
│   │   │   ├── ResponsiveImage.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   └── SkipToContent.tsx
│   │   ├── layout/
│   │   │   ├── Footer.module.css
│   │   │   ├── Footer.tsx
│   │   │   ├── FooterNavigation.tsx
│   │   │   ├── Header.module.css
│   │   │   ├── Header.tsx
│   │   │   ├── MainContainer.tsx
│   │   │   ├── MobileNavbar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── NavigationLink.tsx
│   │   │   ├── ScrollControls.module.css
│   │   │   ├── ScrollControls.tsx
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
│   │   ├── insights.ts
│   │   ├── portfolio.ts
│   │   ├── pricing.ts
│   │   ├── services.ts
│   │   ├── site-content.ts
│   │   └── testimonials.ts
│   ├── features/
│   │   ├── about/
│   │   │   └── components/
│   │   │       ├── .gitkeep
│   │   │       ├── AboutApproachSection.tsx
│   │   │       ├── AboutIntroductionSection.tsx
│   │   │       ├── AboutPage.module.css
│   │   │       ├── AboutValuesSection.tsx
│   │   │       ├── EngagementTermsSection.tsx
│   │   │       ├── FounderProfileSection.tsx
│   │   │       ├── PrincipleIcon.tsx
│   │   │       ├── PrincipleRow.tsx
│   │   │       ├── PrinciplesSection.module.css
│   │   │       ├── PrinciplesSection.tsx
│   │   │       └── ValueCard.tsx
│   │   ├── contact/
│   │   │   ├── components/
│   │   │   │   ├── ContactConfidentialitySection.tsx
│   │   │   │   ├── ContactDetailsSidebar.tsx
│   │   │   │   ├── ContactPage.module.css
│   │   │   │   ├── ContactQuestionsSection.tsx
│   │   │   │   ├── ContactSection.tsx
│   │   │   │   ├── ContactVerification.tsx
│   │   │   │   ├── EnquiryField.tsx
│   │   │   │   ├── EnquiryForm.tsx
│   │   │   │   ├── HomeContactSection.module.css
│   │   │   │   └── HomeContactSection.tsx
│   │   │   ├── schemas/
│   │   │   │   └── contact.schema.ts
│   │   │   └── server/
│   │   │       ├── contactConfig.ts
│   │   │       ├── contactProtection.ts
│   │   │       └── submitContact.ts
│   │   ├── faq/
│   │   │   └── components/
│   │   │       ├── .gitkeep
│   │   │       ├── FAQSection.module.css
│   │   │       └── FAQSection.tsx
│   │   ├── home/
│   │   │   └── components/
│   │   │       ├── ApproachSection.module.css
│   │   │       ├── ApproachSection.tsx
│   │   │       ├── ApproachStepCard.tsx
│   │   │       ├── AudienceSection.module.css
│   │   │       ├── AudienceSection.tsx
│   │   │       ├── AudienceSegmentRow.tsx
│   │   │       ├── ConsultingProcessSection.module.css
│   │   │       ├── ConsultingProcessSection.tsx
│   │   │       ├── ConsultingStageCard.tsx
│   │   │       ├── HeroSection.module.css
│   │   │       ├── HeroSection.tsx
│   │   │       └── HeroVisual.tsx
│   │   ├── portfolio/
│   │   │   ├── components/
│   │   │   │   └── .gitkeep
│   │   │   └── types/
│   │   │       └── .gitkeep
│   │   ├── pricing/
│   │   │   ├── components/
│   │   │   │   ├── .gitkeep
│   │   │   │   ├── CustomEngagementCallout.tsx
│   │   │   │   ├── CustomPackageBuilder.tsx
│   │   │   │   ├── CustomPackageSection.tsx
│   │   │   │   ├── PricingComparisonSection.tsx
│   │   │   │   ├── PricingExclusionsSection.tsx
│   │   │   │   ├── PricingFAQSection.tsx
│   │   │   │   ├── PricingHeroSection.tsx
│   │   │   │   ├── PricingPackageSection.tsx
│   │   │   │   ├── PricingPage.module.css
│   │   │   │   ├── PricingPlanCard.tsx
│   │   │   │   ├── PricingSection.module.css
│   │   │   │   └── PricingSection.tsx
│   │   │   ├── lib/
│   │   │   │   └── customPackage.ts
│   │   │   └── types/
│   │   │       └── .gitkeep
│   │   ├── insights/
│   │   │   └── components/
│   │   │       ├── InsightArticleBody.tsx
│   │   │       ├── InsightArticleHeader.tsx
│   │   │       ├── InsightCard.tsx
│   │   │       ├── InsightSidebar.tsx
│   │   │       ├── Insights.module.css
│   │   │       └── InsightsListing.tsx
│   │   ├── services/
│   │   │   ├── components/
│   │   │   │   ├── .gitkeep
│   │   │   │   ├── ServiceCard.tsx
│   │   │   │   ├── ServiceEngagementSection.tsx
│   │   │   │   ├── ServiceGrid.tsx
│   │   │   │   ├── ServiceIcon.tsx
│   │   │   │   ├── ServicePanels.tsx
│   │   │   │   ├── ServiceSummary.tsx
│   │   │   │   ├── ServicesHeroSection.tsx
│   │   │   │   ├── ServicesPage.module.css
│   │   │   │   ├── ServicesScopeSection.tsx
│   │   │   │   ├── MyanmarContextSection.tsx
│   │   │   │   ├── ServicesSection.module.css
│   │   │   │   └── ServicesSection.tsx
│   │   │   └── types/
│   │   │       └── .gitkeep
│   │   └── testimonials/
│   │       └── components/
│   │           └── .gitkeep
│   ├── hooks/
│   │   ├── .gitkeep
│   │   └── useCarouselProgress.ts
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
│   │   ├── surfaces.css
│   │   ├── tokens.css
│   │   └── typography.css
│   ├── test/
│   │   └── setup.ts
│   └── types/
│       ├── common.ts
│       ├── content.ts
│       ├── insights.ts
│       └── navigation.ts
├── tests/
│   ├── components/
│   │   ├── about.test.tsx
│   │   ├── contact-page.test.tsx
│   │   ├── faq.test.tsx
│   │   ├── foundation.test.tsx
│   │   ├── home-contact.test.tsx
│   │   ├── pricing.test.tsx
│   │   └── services.test.tsx
│   ├── e2e/
│   │   ├── about-carousel.spec.ts
│   │   ├── about.spec.ts
│   │   ├── contact.spec.ts
│   │   ├── fade-effects.spec.ts
│   │   ├── faq.spec.ts
│   │   ├── footer.spec.ts
│   │   ├── home-contact.spec.ts
│   │   ├── home.spec.ts
│   │   ├── insights.spec.ts
│   │   ├── navigation.spec.ts
│   │   ├── page-experience.spec.ts
│   │   ├── pricing.spec.ts
│   │   ├── services-layout.spec.ts
│   │   └── services.spec.ts
│   ├── fixtures/
│   │   └── contact.ts
│   └── unit/
│       ├── contact.delivery.test.ts
│       ├── contact.route.test.ts
│       ├── contact.schema.test.ts
│       ├── custom-package.test.ts
│       └── env.test.ts
├── tsconfig.json
└── vitest.config.ts
```
