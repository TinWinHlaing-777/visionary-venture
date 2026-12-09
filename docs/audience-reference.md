# Who We Work With

The homepage section follows Consulting Services. Its heading, introductory paragraph, four business groups, descriptions and complete Myanmar/international engagement note are transcribed from the supplied screenshot. Browser chrome is excluded. The design uses a black surface with a subtle radial highlight, six vertical guide columns, a two-column desktop layout, numbered rows and fine separators. Below 1024px, the image and audience list stack in reading order.

## Architecture

- `src/content/home.ts`: `homeAudienceContent` owns all copy, stable IDs, numbers, image metadata and the scope note.
- `src/types/content.ts`: `AudienceSegment` describes each group.
- `src/features/home/components/AudienceSection.tsx`: server-side section composition and dimensioned `next/image`.
- `AudienceSegmentRow.tsx`: one typed list item.
- `AudienceSection.module.css`: scoped layout, inverse colors and responsive behavior.

The shared `EditorialHeading` accepts an inherited description-color token for the dark surface, preserving the existing light sections. Existing `Reveal` wrappers provide one-second opacity fades for the introduction, image, rows and note without nested animations. Reduced motion skips the fades, and server HTML remains readable without JavaScript. No dependency was added.

## Image provenance and generation prompt

The source photograph was unavailable in local assets, and the Readdy preview request timed out. A new image was created with the built-in image generation tool to match the reference subject and monochrome mood. It is a recreation, not the original photograph or a client project.

Project asset: `public/images/home/retail-fabrics-packaging.jpg` (1672 × 941). The generated PNG was converted to JPEG at quality 85 for the website; the original output remains under the Codex generated-images directory.

Final prompt:

> Use case: product-mockup. Asset type: wide photographic image for a black-and-white digital consultancy webpage's Who We Work With section. Generate one photorealistic monochrome premium retail still life, landscape 16:9 composition. Close three-quarter overhead view: on the left a neat low stack of folded tactile cotton garments, black on top, then off-white, then charcoal, on a dark charcoal textured studio tabletop. On the right two minimal matte black square rigid packaging boxes, one upper right slightly behind, another lower right partially cropped. Entire still life cropped tightly with real fabric weave, softly curved folds and subtle paper texture. Low-key diffused studio lighting, deep blacks, restrained silver highlights, elegant quiet luxury editorial photography. Match the visual mood and subject of the latest user screenshot's bottom-left photo only. No website UI, no browser chrome, no people, no logos, no lettering, no watermark. Full-bleed image, not a framed mockup.

## Verification

Production build, strict TypeScript, all 28 unit/component tests and all 26 desktop/mobile browser tests passed. Browser coverage checks section order, four groups, image loading, responsive columns, dark heading contrast, smooth opacity fades, reduced motion, no-JavaScript readability and existing navigation. Layouts at 390, 768, 1440 and 2852px had no horizontal overflow. Desktop and mobile captures were visually inspected.
