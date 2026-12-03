# Design system (Awwwards-style)

Rules come from the awwwards-ui-skills guide: Inter 500/700 only, 127px bold display heading, `#E4E4E4` page surface,
`#2F2E30` raised cards, 4px spacing grid, 8px radius, 2px `#5E6AD2` focus ring, `h-dvh` and safe-area insets,
compositor-only animation (transform and opacity), ease-out entrances, 150-200ms interaction feedback.

## Tokens (src/index.css)
| Token | Light | Dark / `.scope-dark` |
|---|---|---|
| base | #E4E4E4 | #191919 |
| raised | #2F2E30 | #2F2E30 |
| ink | #1C1C1C | #ECEEE4 |
| muted | #565656 | #B5B5B5 |
| accent | #5E6AD2 | #5E6AD2 |

Bands alternate light and dark (`tone` prop on `<Section>`). The nav takes the tone of the section behind it.

## Scroll effects (all respect prefers-reduced-motion)
- Progress bar (top): `ScrollProgress`.
- Hero: title, photo and fade parallax tied to scroll. Snow (tsParticles) is lazy-loaded, paused off-screen and skipped for reduced motion.
- About: word-by-word reveal tied to scroll.
- Skills: three rows slide in opposite directions with scroll. Reduced motion gets a static list.
- Projects: sticky stacking cards that scale back as the next one covers them.
- Experience: vertical line draws as you scroll.
- Certifications: first 3 shown, "Show N other certifications" toggle (aria-expanded).

## To do (needs your input)
- Udemy and Scrum.org credential URLs in `Achievements.tsx`.
- A 1200x630 social image for `og:image`.
