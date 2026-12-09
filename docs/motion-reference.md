# Site-wide fade animation

The latest animation request makes fades the shared visual treatment across the site. Entrances change opacity only, using one second and the established smooth easing. Small card delays remain opacity fades. Hover surfaces, borders and content-link underlines cross-fade over 350ms. Navigation underlines draw from left to right over 350ms on hover and keyboard focus; the active page stays underlined. This user-requested exception uses a left-anchored transform and becomes immediate under reduced motion. Closing the mobile navigation uses a short fade-out.

## Shared implementation

Insights cards have a user-requested hover exception: the card scales to 1.015 while its image zooms out from 1.05 to 1 inside the clipped image frame. Keyboard focus uses the same treatment. Card scaling takes 350ms and image scaling takes 600ms with the shared easing. Pointer hover applies only on devices with fine hover input; reduced motion disables both transforms. Layout dimensions and shared opacity entrances stay unchanged.

- `Reveal.tsx` supplies the viewport entrance and forwards native attributes. It animates once on arrival, restores opacity when interrupted and skips motion when reduced motion is requested.
- `FadeIn.tsx` and the compatibility `StaggerContainer.tsx` delegate to Reveal, with no separate variant or provider requirement. Prefer Reveal directly for new content, including its `li` variant for ordered cards.
- `motionSettings.ts` defines Motion timing. The matching CSS token is `--duration-fade: 1000ms` in `src/styles/tokens.css`; keep these values together when changing entrance timing.
- `src/styles/animations.css` supplies common opacity keyframes for native details answers, navigation surfaces and loading placeholders. These entrances apply only when motion is permitted.

## Coverage

Header content, hero text and image, editorial headings, step/service/pricing cards, audience and principle rows, contact content/form, footer and existing standalone sections share Reveal entrances. Error and not-found content use the same wrapper. Header and sticky section sidebars keep positioning outside the animation boundary. Services 01–06 use their original alternating section layout and ordinary document scrolling. Each summary and detail group uses shared Reveal opacity entrances, with no sticky summary, active-service tracking or linked reveal sequence. Content groups fade together, avoiding duplicate animation layers on every nested text node or control.

The hero circle fades with its image group, and its dot completes a continuous 28-second CSS orbit at the user's explicit request. The orbit runs only when reduced motion is not requested; reduced motion keeps its original static orientation. Loading placeholders fade once instead of pulsing. Native FAQ answers fade when opened, with normal disclosure layout changes and no animated height. Pricing glass uses constant backdrop blur; its translucent surface and reflection fade in without changing card geometry or tweening blur. Native keyboard behavior and immediate visible focus remain intact.

Static transforms still position the brand image, decorative dot and chevrons. The dot's parent circle rotates independently without changing layout. CSS sticky positioning and ordinary document scrolling continue to handle section movement.

The About carousel uses opacity-only slide changes with a user-requested timed progress indicator. Only the small indicators change geometrically: the active segment expands and fills, then returns to its compact width when the next segment becomes active. Tracks are 5px thick and closely grouped; content and card dimensions do not animate. `useCarouselProgress` shares an elapsed-time clock between the eight-second slide deadline and compositor-only fill updates. Frames stop while paused, out of view, in a hidden tab or under reduced motion. Hover preserves remaining time, and the active segment doubles as the pause/resume control. Reduced motion keeps a static selected segment and manual navigation. No previous/play/next icon buttons or text tabs remain.

## Shared backgrounds and scroll feedback

The homepage hero, shared PageHero and NextStepSection opt into `.page-grid`. Text-heavy sections, header, footer and fallback pages have no lines. CSS in `src/styles/surfaces.css` masks the six-column pattern out of the left 60% of each selected surface, fading it into open space on the far right. Below 1200px, the line layer is hidden entirely to protect full-width text. Hover and keyboard focus can change its opacity but cannot bypass the mask or the responsive visibility rule. Other `.page-content` sections retain their soft reflection feedback without a grid. Original dark radial backgrounds remain. Decorative layers sit behind content and do not intercept clicks or disturb pinned sidebars.

Reusable surface reflections extend the existing hover treatment to approach, process, audience, service, principle and value cards. They cross-fade without lifting, scaling or tweening blur. CTA reflections, navigation underline drawing on hover/focus and footer link underline fades use the same transition timing. Touch devices avoid persistent decorative hover states. Pricing retains its separate glass reflection and no-shadow requirement.

`ScrollControls` is a small shared client component, mounted once by the root layout. A decorative 2px line follows document reading progress without an animated width transition. Passive scroll events schedule at most one requestAnimationFrame update; body resize observation and pathname changes keep measurements current. The back-to-top button fades in after three quarters of a viewport and uses native smooth scrolling on activation, with immediate scrolling for reduced motion. It restores focus to the main content. No page content or business action depends on these controls, and no continuously running animation or new dependency was added.

## Server rendering and limits

Page content remains server-composed and readable without JavaScript. No global script walks or hides every DOM element. No new dependency, copy, asset, submission capability or launch behavior was added. Contact stays disabled and noindex guards remain enabled.

## Verification

Browser frame checks verify intermediate opacity frames across every homepage section and the header/footer. Interactive checks sample active browser animations during FAQ, glass and mobile-menu interaction, reject geometric/blur/infinite animations except the explicitly requested hero orbit and navigation underline transforms, and verify constant answer/card dimensions during their fades. Dedicated orbit checks verify continuous movement, reduced-motion stillness and resumption when the preference changes. Shared background checks cover all nine marketing routes, line-free text sections, masked decorative heroes, mobile visibility, input-transparent decorative layers, hover/focus reflections, reading progress, keyboard back-to-top behavior and progress reset after navigation. Reduced-motion and no-JavaScript coverage remains in place.
