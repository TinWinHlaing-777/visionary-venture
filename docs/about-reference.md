# About page

The `/about` development placeholder is replaced with all seven supplied sections in order: page hero, consultancy introduction and Myanmar note, How We Work, Values, Founder Profile and focus areas, Engagement Terms, and Next Step. The shared marketing header and footer remain mounted once by the layout. The existing approved brand mark is retained.

All copy and destinations were checked against the supplied screenshots and the [original preview bundle](https://readdy.cc/preview/ecd15861-f726-4aaa-ba3a-165109bbd465/16118373/assets/index-BQqMmE8y.js), inspected as text on 2026-11-21. The downloaded JavaScript was not executed. No founder credentials, business history or marketing claims were invented.

## Content and architecture

`src/content/about.ts` owns the complete page copy, source image metadata, source links, three approach items, three values, four biography paragraphs, three focus areas and four engagement terms. Values share the already verified homepage principle data. The obsolete empty About collection was removed.

The route is a Server Component that composes five feature sections with two shared presentation sections. Feature components live in `src/features/about/components`; they use shared components and typed models rather than making shared UI depend on the About feature. There is no page-wide client boundary, fetch-on-mount or new package.

Reusable presentation:

- `PageHero`: responsive editorial page heading with a grid background and one semantic h1.
- `EditorialHeading`: defaults to the existing h2 presentation and also supports h1, with scoped CSS variables for typography. Existing homepage defaults stay intact.
- `EditorialProse`: lead and paragraph presentation, retained for the founder biography.
- `ImageCarousel`: typed, reusable image stories with scoped client playback state, native disclosures and a no-JavaScript scroll fallback. The introduction supplies its business content from `aboutIntroductionSlides`.
- `NumberedColumns`: semantic ordered cards with responsive separators and shared fade entrances.
- `NextStepSection`: a dark editorial section with two typed action links and mobile stacking.
- `ValueCard` and `PrincipleIcon`: reusable typed About presentation; the icon mapping also serves the existing homepage principle rows.

Metadata uses the verified About description through the shared metadata helper. Noindex, robots and response-header guards remain enabled.

## Original assets

Both assets were downloaded from URLs present in the source bundle and visually checked against the screenshots. They are originals, not generated replacements. Files are stored locally and served through `next/image` with intrinsic dimensions and responsive sizes.

| Asset               | Local file                                    | Intrinsic dimensions |
| ------------------- | --------------------------------------------- | -------------------- |
| Monochrome interior | `public/images/about/minimalist-interior.jpg` | 900 × 1200           |
| Founder portrait    | `public/images/about/tin-win-hlaing.webp`     | 853 × 1280           |

The interior source is the Readdy image-search URL with the `seq=vv-about-01` key, copied from the preview bundle. It now uses a centered cover crop within the carousel. The [founder portrait source](https://storage.helloreaddy.io/project_files/ecd15861-f726-4aaa-ba3a-165109bbd465/8a9433fc-2ec4-4c01-ac3e-3e468cc3e089_compressed_photo_2026-10-21_16-44-05.webp) is preserved without image edits; its measured width is 853px even though the original markup declared 854px. The portrait keeps its full natural aspect ratio.

The introduction also reuses the existing retail fabrics, abstract architecture and strategy planning desk assets from the homepage. No new image generation or download was required. These are illustrative visuals, not new claims about the consultancy's premises or client work. Their intrinsic sizes remain declared in content metadata.

## Layout and motion

The hero uses editorial gutters, two headline lines on wide screens, a restrained grid and responsive type. The introduction now presents four image-led stories: Perspective, Focus, Scope and Evidence. Each has a short title, takeaway and three points; the original lead and three paragraphs remain verbatim under native “Read full context” disclosures. The complete Myanmar note stays visible below the carousel. Image and copy sit side by side on desktop and stack below 1024px. Founder and engagement columns also stack below 1024px. Values move above their cards below 1200px; the cards stack below 640px. The numbered approach columns stack below 768px. Footer and header use their existing responsive behavior.

The carousel cross-fades using the shared one-second timing and advances every eight seconds while at least a quarter of it is visible. Its control row contains four slim progress segments, with no text tabs or previous/play/next icons. The active segment fills linearly toward the next slide; previous segments are filled and future ones are empty. The shared `useCarouselProgress` hook synchronizes the fill and deadline with one elapsed-time clock. It paints only while playback is running, without per-frame React renders. Hover, leaving the viewport and hidden browser tabs freeze the fill and preserve remaining time. Keyboard focus, manual selection and opening context stop playback until the active segment is activated to resume. Clicking another segment selects that story; Arrow Left/Right and Home/End navigation remain available. Reduced motion disables autoplay and gives the selected bar a static fill. Inactive enhanced slides are inert and hidden from the accessibility tree. Each 5px segment retains a minimum 44px target on touch devices, accessible name and screen-reader instructions. All original content is in server HTML; without JavaScript the four stories remain horizontally scrollable with native expandable context. There is no global carousel provider or new dependency.

Inactive progress markers are compact: 10px for a precise pointer and 24px on touch devices. The active track expands to 56–72px over the shared 350ms easing, then shrinks when another slide becomes active. The row has no extra inter-button gap; pointer targets are 24px wide for a mouse and at least 44px for touch. [CSS starting styles](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style) also let the first selected marker grow from its compact state when controls appear. Reduced motion applies the final size immediately. The existing timed fill, pause behavior, keyboard access and hydration gate remain unchanged.

On desktop, the Founder Profile portrait column sticks below the header while the biography, focus areas and actions scroll with the page. It releases at the end of its grid, before Engagement Terms. The sticky wrapper sits outside its fade entrance. The image scales proportionally to the available viewport height, reserving space for the complete caption; it is never cropped. Below 1024px the portrait returns to normal document flow with its original aspect ratio. This behavior uses CSS without scroll handlers or a separate scroll panel.

Autoplay is gated by the existing hydration snapshot as well as the browser motion preference. Server HTML and the first hydration render both emit `data-playing="false"` and `aria-live="polite"`; normal autoplay is enabled after hydration. This prevents the browser-only reduced-motion value from producing mismatched attributes. No hydration warnings are suppressed, and server rendering remains enabled. Fresh loads and hard reloads are checked with both motion preferences in development and production.

Every content group uses the shared opacity-only Reveal entrance, including ordered cards and focus areas. Hover states cross-fade colors and borders. There are no nested entrance layers, card lifts or spinning effects. Reduced motion skips entrances, and complete text and native links remain readable without JavaScript.

## Links and disabled contact

The founder links preserve the original LinkedIn profile and `/contact` consultation destination. Next Step preserves `/contact?package=free` and `/pricing`. The contact route now accepts known source package tiers alongside the existing canonical plan query, so the Free link preselects Growth Snapshot in the disabled preview. Repeated or unknown package values are ignored. Existing service, canonical plan and custom-inquiry selections retain precedence.

The separate Contact and Pricing pages remain at their current migration stages. Contact fields and delivery remain disabled, and no booking, provider, storage or payment integration was introduced. The source engagement note is preserved verbatim.

## Verification

Component coverage protects complete scope and evidence qualifiers, founder biography, focus areas and engagement limits. Desktop/mobile browser checks cover section order, both original images, portrait aspect ratio, active navigation, responsive columns, source destinations, package intent, disabled delivery and no-JavaScript readability. The founder scroll regression checks the start, middle and end of the pinned range, moving biography content, viewport fit and release at 1024 × 600, 1280 × 720 and 2852 × 1556, plus normal mobile flow. Additional layouts at 320, 390, 640, 768, 1024, 1440 and 2852px showed no horizontal overflow. Desktop and mobile screenshots were inspected against the supplied references.

After the hydration fix, production build, strict TypeScript, lint, formatting, whitespace checks, all 34 unit/component tests and all 26 affected About/carousel/shared-experience browser tests passed. Hydration regression tests capture browser console/page errors, verify hydrated playback/live-region attributes on direct loads and reloads, and confirm the stable server attributes without JavaScript. Browser playback coverage uses a controlled clock to verify intermediate fill, off-screen inactivity, completed/upcoming segment states, hover freeze and resume, active-segment pause/resume, manual reset, keyboard interaction, source disclosures and no-JavaScript access. The existing development server on port 3000 was reused and left running.
