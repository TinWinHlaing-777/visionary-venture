# Architecture

This repository is the foundation stage of the Visionary Venture website. It does not reproduce the Readdy design yet.

- `src/app`: route composition, layouts, metadata, error boundaries and HTTP handlers. Pages remain Server Components.
- `src/features`: business UI, contracts and feature logic. Contact validation and server submission have separate entry points.
- `src/components`: shared presentation with no dependencies on business features. Interactive primitives and animation wrappers create small client boundaries.
- `src/content`: typed source content. Empty collections mean content has not been verified; they must never be replaced with invented projects, prices or testimonials.
- `src/config`: site identity, route navigation, SEO policy and token references.
- `src/lib`: environment handling, metadata and infrastructure. Private integrations use `server-only`.

Dependency direction: routes → features → shared presentation/utilities. Content imports types only. Shared components never import features. Use direct imports through `@/`; do not barrel-export server helpers into client modules.

Static content needs no client fetch, global store or query library. Theme composition uses semantic tokens and explicit dark surfaces; there is no user theme switch. Motion is opt-in per component and honors reduced motion.

Contact submission returns an explicit unavailable response until delivery, durable rate limiting and spam protection are implemented. No request is accepted or stored. Site indexing stays disabled until verified content and an approved canonical origin are configured.
