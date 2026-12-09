# Consulting Process

The homepage section follows Who We Work With. The supplied screenshot defines the heading, introductory sentence, four stages, numbers and full descriptions. All wording is preserved, including the final stage's “where included” qualifier. Browser chrome is excluded.

## Responsibilities

- `src/content/home.ts`: `homeProcessContent` owns the heading, introduction, stable stage IDs, numbering and descriptions.
- `src/types/content.ts`: `ConsultingStage` describes a stage.
- `src/features/home/components/ConsultingProcessSection.tsx`: server-side section composition using the shared `EditorialHeading`.
- `ConsultingStageCard.tsx`: one typed ordered-list item using shared `Reveal`.
- `ConsultingProcessSection.module.css`: the white surface, fluid typography, four-column timeline and decorative dots/rules.

Below 1024px, the stages use two columns; below 640px, they stack in reading order. Display numbers and timeline decoration are hidden from assistive technology because the ordered list already conveys sequence. Each stage fades in once with a 100ms stagger. Reduced motion skips entrances, and content remains readable without JavaScript. No new package, image, client state or business behavior is required.

## Verification

Production build, strict TypeScript, lint, 29 unit/component tests and 28 desktop/mobile browser tests passed. Browser coverage checks placement after audiences, all four stages, desktop columns/mobile stacking, opacity fades, reduced motion, no-JavaScript readability and existing navigation behavior. Responsive layout checks at 320, 390, 768, 1024, 1440 and 2852px showed no horizontal overflow.
