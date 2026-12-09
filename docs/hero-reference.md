# Homepage hero

The implementation follows the user's supplied Readdy screenshot. Visible text is stored verbatim in `src/content/home.ts`: the Myanmar consultancy eyebrow, both headline lines, full introduction, two CTA labels, italic tagline, and complete focus-card copy. Both service links lead to `/services`; the business CTA leads to `/contact`.

`HeroSection` and `HeroVisual` compose content as Server Components, enhanced by shared `Reveal` client boundaries for their entrances. The layout continues the header's six-column grid, uses a two-column desktop composition, stacks on small screens, and keeps decorative circle markup outside the accessibility tree. The circle fades in with the image/focus group, and its dot completes a smooth, continuous 28-second orbit using CSS. This user-requested decoration is an exception to the fade-only content treatment. Reduced-motion preferences keep the circle stationary and skip entrances. No new dependency or client boundary is required. Keyboard focus stays visible on all three hero links.

## Verification

Browser coverage verifies image loading, both CTA destinations, focus-card navigation, skip links, a continuously moving orbit that stops under reduced motion, once-only entrance effects, readability without JavaScript and sticky navigation that remains usable after scrolling. Existing layout checks cover 320, 390, 768, 1024, 1440, 1976 and 2852px. The orbit changes no layout dimensions. The user's existing development server on port 3000 is left running.

## Image provenance

The original image file was not available, and the Readdy URL remained inaccessible. A separate architectural image was recreated with the built-in imagegen tool. It is a generated visual recreation, not an extracted original asset.

- Project asset: `public/images/hero/abstract-architecture.png`
- Dimensions: 1374 × 1145 pixels (6:5)
- Source output retained: `/Users/tinwinhlaing/.codex/generated_images/01a1f9b6-a7da-7a50-a066-5ff9e9d62a13/exec-307e6ac2-f926-415d-93ef-45ed4673f80c.png`
- Served through `next/image` with responsive sizes, reserved aspect ratio and preload. The decorative orbit is CSS and is not baked into the image.

## Generation prompt

> Use case: stylized-concept. Asset type: photographic abstract architecture image for a premium monochrome business consultancy hero, image only, no webpage or typography. Create a grayscale architectural photograph/render of intersecting monumental geometric planes, closely matching this composition: near-square 6:5 landscape frame. A very tall matte black angular wall dominates the left half, its top edge rising diagonally from left at 16% height to a point at 42% width and 1% height, with its right edge sloping down toward the center bottom at 52% width and 85% height. A second shorter black triangular/rectangular plane rises from the center-bottom toward the far right at about 60% height. Soft pale gray sky fills the top-right background. Light gray concrete surfaces and subtle dark reflections form an abstract V-shaped folded architecture across the lower quarter. Crisp hard architectural edges, large featureless planes, quiet editorial minimalism, subtle realistic texture, soft diffuse overcast light, high contrast black and silver, no buildings with windows, no people, no text, no letters, no logos, no watermarks, no circles or graphic overlays. The crop is a close study of the geometric forms, not a distant view. Image is full bleed edge to edge.
