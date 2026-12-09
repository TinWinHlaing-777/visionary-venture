# Homepage FAQ

The section follows Our Principles. It preserves the supplied heading, introduction, resource links, eight questions and all original answers. The screenshots expose only the first answer; the remaining answers were recovered from the reference's JavaScript bundle and checked against the final content module without executing the downloaded code.

Source: [Readdy preview](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/), [reference bundle](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/assets/index-BQqMmE8y.js), retrieved 2026-11-21. The initial web-reader request failed, but direct HTTP access to the document and bundle succeeded. No FAQ answers were invented.

## Responsibilities

- `src/content/faq.ts`: canonical heading, introduction, destinations, stable IDs, questions and complete answers.
- `src/features/faq/components/FAQSection.tsx`: server-side section composition, resource links and sticky sidebar.
- `FAQItem.tsx`: a native disclosure with a named answer region and decorative plus/minus indicator.
- `FAQSection.module.css`: responsive grid, section-bounded sticky positioning, separators, indicators and disclosure transitions.
- `tests/e2e/faq.spec.ts`: disclosure interaction, keyboard/no-JavaScript behavior, resource destinations and actual scroll geometry.

## Scroll behavior

At desktop widths, the left sidebar sticks beneath the existing navbar with a fluid gap. Its grid parent is the FAQ layout, so the sidebar is constrained to this section and releases when the remaining questions reach its bottom edge. The right column moves with the normal document scroll; there is no nested scroll region, scroll interception or fixed-position JavaScript. Sticky positioning is on the sidebar itself, outside its child fade wrappers.

Below 1024px, the columns stack and the introduction flows normally so it cannot cover the questions. Sidebar content and resource links remain readable on short desktop viewports, including the checked 1024 × 600 layout.

## Disclosures and motion

The first answer opens initially, and the shared native disclosure group allows one open answer at a time or all closed. Enter and Space operate the summaries. All answers are present in server HTML, and the disclosures remain usable without JavaScript. The shared Reveal component adds section entrances without wrapping the entire sticky layout.

The later site-wide fade-only request replaces animated answer height with a one-second opacity entrance from the shared CSS fade rule. Native details controls handle the open/closed layout immediately; the answer itself fades in. Reduced motion skips the fade. Keyboard controls, exclusive disclosure grouping and no-JavaScript behavior remain native. No package or client interaction module was added.

## Linked pages and limits

The original destinations are `/pricing`, `/privacy` and `/terms`. Pricing remains its existing development placeholder. Privacy and Terms have explicitly labeled draft development placeholders, pending their own reviewed page migration. The FAQ's exact source wording about pending policy review is retained; the linked placeholders do not pretend to be complete or effective legal documents. Indexing guards and disabled contact delivery remain in place.

## Verification

Production build, strict TypeScript, lint, all 32 unit/component tests and 38 desktop/mobile browser tests passed. Geometry tests measured a fixed sidebar at the beginning, midpoint and end of its sticky range, confirmed that questions moved, and verified release at the parent boundary. Keyboard and no-JavaScript disclosure tests passed. Additional checks at 320, 390, 768, 1024, 1440 and 2852px found no horizontal overflow. Desktop/mobile screenshots were visually inspected, and intermediate answer-opacity frames and reduced-motion settings were checked in the browser.
