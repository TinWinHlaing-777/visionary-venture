# Our Approach

Implemented directly after the homepage hero from the user-supplied screenshot on 2026-11-21. The heading, full introductory paragraph, step numbers, titles and descriptions are preserved verbatim. The screenshot's light surface, generous spacing, eyebrow rule, two-line heading and three-column divider layout are reproduced with fluid typography and spacing. Narrow layouts stack the steps with horizontal dividers.

## Responsibilities

- `src/app/(marketing)/page.tsx` composes the hero, approach and consulting services sections in order.
- `src/content/home.ts` exports `homeApproachContent`, keeping all copy and step data outside JSX.
- `src/types/content.ts` owns the `ApproachStep` data contract.
- `src/features/home/components/ApproachSection.tsx` handles section composition and semantic headings/list markup.
- `ApproachStepCard.tsx` renders one typed step without knowing the entire page or owning any copy.
- `ApproachSection.module.css` scopes presentation and consumes shared design tokens.
- `src/components/common/EditorialHeading.tsx` and its CSS module share the heading presentation with Consulting Services. Section spacing comes from the editorial tokens in `src/styles/tokens.css`.

Both feature components compose their content on the server. Shared `Reveal` boundaries animate the introduction and stagger the three cards as they enter view, with reduced-motion support. The section needs no business state, API request, new dependency or additional asset. An ordered list preserves process semantics; decorative rules and display numbering are hidden from assistive technology to avoid announcing the numbers twice.

## Verification

Lint, strict TypeScript, formatting, production build, all 26 unit/component tests and all 22 desktop/mobile browser tests passed. Browser coverage verifies the section follows the hero, preserves the three ordered steps, uses columns on desktop and stacked rows on mobile, and introduces no horizontal overflow. Entrance effects run once when scrolled into view; reduced-motion preferences and readability without JavaScript are covered separately. Additional layout checks passed at 320, 390, 768, 1024, 1440, 1976 and 2852px. Final desktop and mobile screenshots were visually inspected. The existing development server on port 3000 was reused and left running.
