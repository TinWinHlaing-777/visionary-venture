# Homepage Pricing

The section follows Consulting Process and preserves the supplied screenshots' heading, introduction, three plans, billing terms, 25 deliverables, recommendation badge, scope notes, inquiry actions, custom-engagement callout and payment notice. The supplied prices are $0 once for Growth Snapshot, $399 per project for Strategic Audit, and $1,099 per month for Growth Advisory. No checkout or payment integration has been added.

## Responsibilities

- `src/content/pricing.ts`: canonical, typed plan data and all section/action copy.
- `src/types/content.ts`: `PricingPlan` contract.
- `src/features/pricing/components/PricingSection.tsx`: server-side section composition with the shared editorial heading and smooth fades.
- `PricingPlanCard.tsx`: one plan, semantic deliverables list, billing label, scope note and native inquiry link.
- `CustomEngagementCallout.tsx`: the supplied tailored-engagement prompt.
- `PricingSection.module.css`: responsive columns, local inverse card tokens, the Pro highlight and aligned actions.

The three cards share a row and align their actions on desktop. Below 1200px they stack, avoiding narrow columns for the long deliverables. The header link moves below the introduction on phones. Cards, heading, callout and notice use existing opacity fades, with reduced-motion and no-JavaScript readability preserved. Pointer hover and keyboard focus fade in translucent glass surfaces, diagonal highlights and fine reflective edges over 350ms. A constant 14px backdrop blur becomes visible as the opaque background fades to translucent; the blur amount itself does not animate. Highlights sit behind the content and never intercept pointer input. Touch devices avoid persistent hover states and reduced motion makes these changes immediate. Pro retains its dark surface without a shadow. No dependency or image was added.

## Links and limits

Plan inquiries open `/contact?plan=<known-id>` and the custom inquiry uses `/contact?inquiry=custom-engagement`. Contact resolves known values from canonical content and preselects the subject. Unknown or repeated plan IDs leave it blank. Existing service inquiries retain precedence. Fields and submission remain disabled until real delivery and abuse protection exist.

“Full pricing detail” now targets the complete `/pricing` route described below.

## Initial homepage verification

All 30 unit/component tests and 30 desktop/mobile browser tests passed. Coverage checks plan order, feature counts, supplied prices and scope limits, recommended styling, desktop alignment/mobile stacking, all inquiry destinations and preselection, invalid query handling, opacity fades, reduced motion and no-JavaScript readability. Production build, strict TypeScript and lint passed. Layout checks at 320, 390, 768, 1024, 1440 and 2852px showed no horizontal overflow. Desktop and mobile screenshots were reviewed.

## Standalone Pricing page — 2026-11-22

Source: https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/pricing

The browser rendered the reference successfully. Its HTML and `assets/index-BQqMmE8y.js` bundle confirmed the hero, three original plans, 25 deliverables, fee note, seven-row comparison, five exclusions, custom callout, eight FAQ questions/answers and final CTA. The reference has no pricing imagery. No image or dependency was needed.

The user requested successive sections instead of three horizontal cards, more service detail, and customer customization. Pricing therefore has ten top-level sections: hero; Free; Pro; Plus; fee note; comparison; exclusions; custom builder; FAQ; final CTA. Each package is a full-width section with overview/price/action on the left and its complete original deliverables, written output, consultation and related-service links on the right. Mobile stacks those columns. Pro uses a flat dark surface without a shadow. Extra explanations stay within the verified deliverables; they do not add entitlements or delivery deadlines. Canonical prices are shared with Home.

- `PricingHeroSection` uses shared `PageHero`, source assurances and package hash links.
- `PricingPackageSection` renders all three packages from typed content; no duplicated plan markup or separate price literals.
- `PricingComparisonSection` retains every source cell, with keyboard-accessible horizontal overflow on phones.
- `PricingExclusionsSection` preserves all five source limitations.
- `CustomPackageSection` server-passes the six existing service options to `CustomPackageBuilder`. Customers can select any combination and choose one-time, monthly or undecided engagement; reset clears both. The live brief updates with selection. Fees remain agreed after discussion, with written scope before work begins. No synthetic estimate, checkout or submission success is shown.
- `PricingFAQSection` reuses shared `FAQItem` (extracted with unchanged Home styles/behavior). Its left introduction uses a sticky wrapper outside the entrance animation, holding below the navbar while the questions scroll and releasing at the section end. Mobile and viewports at most 600px tall use a static introduction. All eight source answers remain in server HTML; native grouped disclosures work by keyboard and without JavaScript.
- The route reuses the marketing Header/Footer, shared final CTA and Reveal. Decorative grids appear only on the hero/final CTA, masked away from the text. Entrances use opacity fades and honor reduced motion.

Package actions preserve reference `/contact?package=free|pro|plus` links. The native custom form GETs `/contact?package=custom&scope=<known-service-id>&cadence=<known-preference>`, with repeated `scope` for multiple selections. Query values contain only non-private selection IDs. `resolveCustomPackage` accepts unknown input, limits the array to six, ignores invalid values, deduplicates in canonical order and builds text exclusively from verified content. Contact displays a readable selection summary and prefilled disabled fields. Legacy custom links still work; existing service/plan precedence remains intact. Unknown or repeated package values do not select a package.

A production no-JavaScript browser check exposed Contact's previous loading boundary remaining on “Loading page.” Removing that route-local boundary lets its small async query resolution finish before streaming the document. Native custom handoff requires no client scripting; delivery remains unavailable under the existing project policy. No indexing or launch guards were changed.

## Pricing page verification

On 2026-11-22, `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, `pnpm test` (49 passing tests), `pnpm build` and the complete `pnpm test:e2e --workers=2` suite (97 passing; one existing desktop-only case skipped in the mobile project) passed. `git diff --check` passed. Pricing browser coverage verifies sequential full-width sections, exact prices and all 25 deliverables, original comparison/exclusions, package anchors and Contact intent, keyboard selection/reset, custom-brief handoff with and without JavaScript, FAQ controls, opacity entrances, reduced motion, no console errors and noindex metadata. Existing Home/About tests now assert the completed Pricing heading instead of the placeholder. The Services reduced-motion assertion polls for the browser to finish applying the changed media preference.

Desktop/mobile screenshots were visually reviewed. Layout checks at 320, 393, 768, 1024, 1440 and 2852px found no document overflow; the comparison has its own horizontal viewport on narrow screens. The user's development server remains running on port 3000. No deployment was performed.

The 2026-11-23 FAQ sticky-column update passed browser checks at multiple points through the scroll range, release at the section boundary, static mobile/short-screen fallback and CSS behavior without JavaScript. The desktop pinned state was visually reviewed. Together with the Services opacity-only adjustment, 25 affected browser tests passed (three desktop-only cases skipped on mobile); all 49 unit/component tests, lint, typecheck, formatting and production build also passed.
