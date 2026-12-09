# Homepage Contact

The Contact section follows FAQ and matches the supplied two-column reference. The heading, introduction, Free snapshot hint, full contact page link, nine field labels, dropdown options, consent and submit label preserve the original wording. Industry and package choices were recovered from the reference bundle without executing downloaded code.

Source: [Readdy preview](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/), [reference bundle](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/assets/index-BQqMmE8y.js), retrieved 2026-11-21, alongside the supplied desktop screenshots.

## Responsibilities

- `src/content/contact.ts`: homepage copy, field labels, options, consent and disabled status, separate from the existing standalone page content.
- `HomeContactSection.tsx`: server-side composition, section-bounded sticky introduction and shared fade entrances.
- `EnquiryFormPreview.tsx`: labeled native controls inside a disabled fieldset, a disabled submit button and an explicit unavailable status.
- `EnquiryField.tsx`: associated label, required marker and grid placement.
- `HomeContactSection.module.css`: responsive columns, sticky offset, form surface, control sizing and mobile stacking.

## Scroll and responsive behavior

At widths of 1024px and above, the introduction remains beneath the navbar while the form moves with normal document scrolling. It releases at the section boundary. Sticky positioning is outside the child fade wrappers; no nested scroll container or scroll interception is used. Below 1024px, the introduction and form stack and flow normally. Form fields use paired columns until the single-column layout below 640px.

The shared Reveal component supplies smooth opacity-only entrances and honors reduced motion. No animation library or dependency was added.

## Disabled preview and source exception

Project instructions require contact to remain disabled until verified fields, a real provider, durable rate limiting and spam protection are implemented together. This section is a Server Component preview: all fields, consent and submission are disabled. No submission action, message state, provider or storage was added. The 500-character limit and initial 0/500 display preserve the reference presentation.

The source footer claims that submissions are stored in a built-in Forms panel. This repository has no such panel. That wording is archived as `sourceStorageNote` in the content module and is not rendered. The visible status instead states that enquiry submission is not available yet and that no payment is taken through the website.

The Full contact page link retains its original `/contact` destination. That separate page remains a disabled preview. Existing query preselection, schema and unavailable API contract remain in place; the About migration additionally recognizes the original package-tier query used by its Free Snapshot action. No live Readdy endpoint was copied or activated. Indexing guards remain in place.

## Verification

Lint, production build, strict TypeScript, all 33 unit/component tests and all 42 desktop/mobile browser tests passed. Contact checks cover exact labels and options, disabled controls, the consent text, character limit, section order, linked destination, responsive field placement, sticky positioning across its scroll range and release at the section boundary. Width checks at 320, 390, 768, 1024, 1280, 1440 and 2852px found no horizontal overflow. The pinned introduction also fits the checked 1024 × 600 short desktop viewport. Desktop and mobile screenshots were visually inspected.

## Standalone Contact page (2026-11-25)

Inspected the [Contact reference](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/contact) at 1440px and 390px widths and recovered its copy and form options from the original bundle. The page has a shared PageHero with three assurances, a two-column enquiry/details section, four always-visible common questions, a confidentiality note and the shared footer. The right column contains direct contact, package reference and four engagement stages. It uses the existing verified LinkedIn link; the source has no email or booking URL, so neither has been invented. Existing FAQ answers and process stages are reused verbatim.

`ContactSection` composes the page with `ContactDetailsSidebar`, `ContactQuestionsSection` and `ContactConfidentialitySection`. `ContactPage.module.css` supplies page layout; `EnquiryFormPreview` and its native fields remain shared with the homepage. The provisional four-field client form has been removed. No provider, message state, submission endpoint, storage claim or success path has been added. The original Submit Enquiry label remains on a disabled button with an explicit unavailable status. The source Forms panel claim remains only in the content provenance field, not in the rendered page.

Current package links and legacy plan/inquiry links preselect the matching original package option. Validated service or plan intent takes precedence over custom requests. A visible Enquiry context carries the old subject intent without introducing an extra source form field. The complete custom selection remains visible separately; briefs at or below 500 characters also prefill Additional details. Longer briefs stay complete in the summary and leave the limited textarea empty. Invalid or repeated selection inputs are ignored. No private user text is added to URLs or logged. Everything is server-rendered, including selections, and remains readable without JavaScript. Contact stays disabled and unindexed.

Contact component and browser coverage checks complete content, field associations, disabled controls, reference links, responsive placement, package preselection, complete custom briefs, invalid inputs, query precedence, and direct rendering without JavaScript. Existing navigation and pricing handoff assertions now use the source field names and visible context summary.

## Editable forms and email delivery (2026-11-25)

The owner subsequently authorized editable controls and real email delivery. `EnquiryForm` replaces `EnquiryFormPreview` on both pages, with runtime delivery availability, server/client validation, live details counter, consent validation, verification, pending/error/success states and retry preservation. The handler integrates Resend, server-verified Turnstile and atomic Redis limits. The complete brief remains part of the email even when it exceeds the 500-character details field. No private values are placed in URLs, browser storage or logs. Source form labels, layout, package choices and query handoffs remain intact. See [email setup](contact-email-setup.md) for credentials, local sandbox sending and the live-delivery verification limit. The earlier disabled-preview sections above describe the migration's historical state.
