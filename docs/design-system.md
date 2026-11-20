# Design system

The foundation uses a monochrome palette with semantic shadcn tokens. `src/styles/tokens.css` owns brand colors, fluid layout spacing, radius, shadows and duration; `src/app/globals.css` maps these into Tailwind v4's CSS-first theme. No legacy Tailwind configuration is needed.

Body typography uses Geist through `next/font`; heading sizes use `clamp()`. Main content width is 80rem with fluid gutters. Controls have visible focus rings and mobile navigation uses a modal sheet with keyboard focus management. White/near-black and inverse surfaces provide strong text contrast; medium gray is reserved for secondary content on light surfaces.

Use MainContainer, SectionContainer, SectionHeading and CTAButton before adding one-off layout rules. Keep tokens centralized. Motion is opt-in with reduced-motion support; do not add parallax or continuous effects without a concrete design need.

`public/images/brand` is reserved for approved identity artwork. The generated Next.js favicon is retained as a development asset pending approved artwork. Never portray it as the final logo.
