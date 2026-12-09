# Our Principles

The homepage section follows Pricing and preserves the screenshot's heading, three named principles, full descriptions and consultancy link. Its two-column desktop layout pairs the framed desk photograph with the content; smaller screens stack the image and text. The image's lower-right corner rule is CSS decoration. Icon tiles use the installed Lucide set.

## Responsibilities

- `src/content/about.ts`: canonical principle copy, stable IDs, icon keys, image metadata and the About destination. The separate About page content collection remains empty.
- `src/types/content.ts`: `ConsultancyPrinciple` and `PrincipleIcon` contracts.
- `src/features/about/components/PrinciplesSection.tsx`: server-side composition with dimensioned `next/image`, shared `EditorialHeading` and the native About link.
- `PrincipleRow.tsx`: one typed list item and decorative icon.
- `PrinciplesSection.module.css`: fluid spacing, two-column layout, image frame, separators and responsive stacking.

The shared editorial heading now allows an omitted description, avoiding an empty paragraph or invented introduction. Existing sections retain their descriptions. Image, heading, rows and link use the established one-second opacity fades; reduced motion and no-JavaScript readability are preserved. No new package was added.

## Image provenance and generation prompt

The original desk photograph was not available in the project assets. A new image was created with the built-in image generation tool to match the reference subject, monochrome palette and composition. It is a recreation, not an original client document or photograph. The small document headings are illustrative elements supplied in the prompt, not consultancy deliverables.

Project asset: `public/images/home/strategy-planning-desk.jpg` (1402 × 1122), converted to JPEG at quality 85. The generated PNG remains in the Codex generated-images directory.

Final prompt:

> Use case: photorealistic-natural. Asset type: monochrome editorial photograph for a consultancy webpage, landscape 5:4 aspect ratio. Primary request: recreate the subject, framing and mood of a minimalist strategy-planning desk photo. A white desk viewed from a slightly elevated three-quarter angle, against a plain pale gray wall. Upper left: a white ceramic mug of black coffee, a short stack of neutral notebooks behind it. Spread white printed strategy documents across the center and left of the desk, subtle grayscale charts and a black-and-white architecture photograph on one page. Three large document headings only, exactly 'STRATEGY', 'STRATEGIC PLAN', 'EXECUTIVE SUMMARY'; body copy tiny and softly out of focus, no readable company details or metrics. Lower right foreground: a closed matte black notebook with a black pen resting diagonally on it, cropped at the right and lower edges. Lots of quiet gray wall in the upper third. Real paper and ceramic textures, soft natural side lighting, gentle shadows, restrained black/white/gray palette. No people, no branding, no logos, no UI, no browser chrome, no watermark. Full-bleed finished photograph, not a webpage mockup.

## Destination

“More about the consultancy” targets the existing `/about` development route. The standalone About page still awaits its own supplied reference; no additional business biography or claims were invented.

## Verification

Production build, strict TypeScript, lint, formatting, all 31 unit/component tests and all 32 desktop/mobile browser tests passed. Browser coverage verifies placement after Pricing, the loaded desk image, all three principles, desktop columns/mobile stacking, the About destination, opacity fades, reduced motion and no-JavaScript readability. Layouts at 320, 390, 768, 1024, 1440 and 2852px had no horizontal overflow. Desktop and mobile section screenshots were visually reviewed.
