# Shared footer

The footer matches the supplied black four-column reference: brand statement and location, LinkedIn, six page links, five service links, legal links and draft notice, contact action, copyright and tagline. The existing approved brand mark is reused with an inverse treatment instead of replacing it with the source's earlier text mark.

Source: supplied screenshot and [Readdy preview bundle](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/assets/index-BQqMmE8y.js), inspected as text on 2026-11-21. The original footer function confirms the LinkedIn profile URL and five service fragment destinations. No business details or social destinations were invented. The copyright year follows the supplied 2026 reference.

## Reuse and structure

- `src/components/layout/Footer.tsx` is the shared Server Component already mounted once by the marketing layout. Every marketing route receives the same footer; individual pages do not duplicate it.
- `FooterNavigation.tsx` renders a typed heading and list of links for each footer navigation landmark. It accepts a title and readonly navigation items, with no dependency on business features.
- `Footer.module.css` owns the responsive layout, inverse surface and hover treatments.
- `src/content/site-content.ts` owns verified footer copy, service destinations, legal links and the LinkedIn destination. The footer reuses existing navigation and contact CTA configuration.
- `BrandLogo` accepts an optional inverse tone. Its default appearance remains the existing navbar treatment, and both tones use the same image asset.

## Responsive behavior and accessibility

Wide screens use the reference's twelve-column grid, including the space between brand and page links. Below 1280px, the brand spans the top row over three navigation columns. Below 768px, navigation uses two columns with legal beneath; below 480px, all groups stack. The lower copyright row stacks on small screens. Typography and spacing scale with the established editorial gutters.

All footer links have at least 44px touch height and visible white keyboard focus outlines. Muted text uses a readable gray on black. Hover colors, borders and the LinkedIn surface ease with the shared duration tokens. Shared Reveal wrappers provide smooth opacity entrances with reduced-motion support; content and links remain available without JavaScript. No dependency or new image asset was added.

## Preserved destinations and limits

The five service links retain their original `/services#…` fragments. The Services route is still a development placeholder, so its source detail sections and fragment targets await the separate page migration. Privacy and Terms likewise retain their existing draft pages. The footer explicitly preserves the source's pending-review notice. The contact action targets the disabled contact page; no submission, indexing or launch behavior changes.

## Verification

Production build, strict TypeScript and all 46 desktop/mobile browser tests passed. The 33 unit/component tests also passed. Footer coverage verifies a single shared footer across routes, original destinations, keyboard focus, mobile stacking, inverse brand treatment, touch sizes and navigation without JavaScript. Desktop and mobile screenshots were visually reviewed. The existing header tests now scope repeated brand/action labels to their intended landmark, matching the additional footer navigation.
