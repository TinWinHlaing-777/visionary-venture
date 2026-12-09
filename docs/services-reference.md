# Consulting Services

The homepage section follows Our Approach and preserves the supplied screenshots' heading, introduction, six services, full descriptions, problem statements, potential value and discussion labels. Cards form three columns on large screens, two on tablets and one on small screens. Hover and keyboard focus highlight the card and invert its icon. Shared Reveal entrances honor reduced motion and keep server HTML readable.

## Responsibilities

- `src/content/services.ts`: canonical service copy, stable IDs, numbering, icon keys and section labels.
- `src/types/content.ts`: typed `Service` and icon-key contracts.
- `src/features/services/components/ServicesSection.tsx`: section composition.
- `ServiceGrid.tsx`: ordered, responsive collection with stagger timing.
- `ServiceCard.tsx`: one homepage service, semantic problem/value definitions and inquiry link. `ServiceIcon.tsx` shares the typed Lucide mapping with the full Services page.
- `src/components/common/EditorialHeading.tsx`: shared, animated heading presentation used by both Approach and Services. Editorial spacing tokens live in `src/styles/tokens.css`.

These feature modules remain Server Components. They depend on shared presentation and typed content; shared UI has no service-specific imports. No new package or image asset is required. The Readdy promotional overlay and browser chrome in the screenshots are not website content.

## Inquiry behavior

Each discussion link opens `/contact?service=<known-id>`. The contact route resolves the ID against canonical service data and supplies the title to the contact feature as its initial subject. Unknown or repeated IDs produce no preselection. The provisional form remains disabled and never claims to send a message. A changed selection resets the provisional form's initial values.

Contact's inexpensive request-dependent query resolution now renders without a loading boundary. The Pricing implementation removed the remaining route-local fallback after a no-JavaScript browser test showed it hiding the completed enquiry brief. Both static marketing content and Contact remain readable without client scripts.

The homepage cards retain their original description, problem and potential value. The standalone Services page uses the separate detailed descriptions, 38 included items and 18 questions supplied in the newer screenshots. No results or guarantees have been invented.

## Standalone Services page

The original alternating design is restored at the user’s request on 2026-11-23. The page has ten top-level sections: hero, six separate complete engagement sections, Scope, Myanmar Context and Next Step. The marketing layout supplies the shared header and footer once.

- `ServiceEngagementSection` is a reusable Server Component that composes the existing `ServiceSummary` and `ServicePanels` from canonical content. Odd-numbered services show the summary on the left and panels on the right; even-numbered services reverse those columns. Below 1200px, every summary precedes its panels in one column, matching DOM reading order.
- The six detailed descriptions, 38 included items, 18 questions, original numbers/icons, problem/value copy and inquiry destinations remain unchanged.
- Every section uses normal document flow. There is no fixed or sticky summary, shared scroll scene, active-service selection, focus transfer, scroll interception or connection between left/right entrances. The scene Client Component and its CSS were removed.
- Summaries and panel groups retain the shared one-second opacity entrance independently. Reduced-motion users skip entrances; server-rendered content stays readable without JavaScript.
- Canonical service IDs live on their sections. Four original footer aliases remain as native anchors at the same section tops. Navigation, direct hash loads, reloads and browser history use native links without a custom handler.

`ServicesScopeSection` reuses the four consulting stages. `MyanmarContextSection` preserves eight local considerations and the full limitation note. Shared `NumberedRows` supplies ordered rows with optional titles. `NextStepSection` retains both source actions, including `/contact?package=free`. Every engagement retains `/contact?service=<known-id>`. Contact delivery stays disabled.

Only the hero and Next Step opt into masked background lines; detailed text remains line-free. The original section spacing and fluid typography apply again, without viewport-fit reductions for the removed pinned layout. No dependency, business copy, payment behavior or indexing guard changed.

## Verification

Browser coverage checks original alternating desktop columns, mobile stacking, both columns moving by the same scroll distance, all six visible inquiry actions, native and legacy anchors, direct hash loads, reload/history navigation, reduced motion, no-JavaScript readability and responsive overflow. Component coverage preserves all service content and source destinations.

Restoration checks passed: lint, strict TypeScript, formatting, production build, all 49 unit/component tests, 18 affected desktop/mobile browser tests and whitespace checks. Screenshots of the first two restored sections were visually reviewed. The existing development server remains running on port 3000.
