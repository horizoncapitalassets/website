# Horizon Capital — Design Guidelines

Reference for anyone (or any agent) changing the website's look. The code is the source of truth for
exact values: tokens live in `:root` in `css/styles.css`. This file explains what each one is for.

This folder is documentation only. It is not copied into the deployed site.

## Brand

- Name: **Horizon Capital Real Estate** (legal entity: Horizon Capital Real Estate LLC)
- Slogan: *Eyes on the Horizon, Capital Built to Last*
- Tone: calm, confident, data-driven, long-term. Plain language, no hype.
- Look: clean, lots of white space, one strong photo, teal as the brand color, warm gold as a rare accent.

## Logo

- File: `assets/logo.png` (tightly cropped, on white). Use only on white or very light backgrounds.
- Header height is `--logo-h` (56px). Do not stretch; set `width="auto"` via CSS and keep the `width`/`height` attributes.
- Do not recolor, rotate, add effects, or place on photos. Source files live in the project's shared files, not in the repo.
- Icons (`favicon.ico`, `apple-touch-icon.png`, `assets/favicon-32x32.png`) use the arch mark only.

## Color palette

| Token | Hex | Role |
|---|---|---|
| `--color-primary` | `#2A7A7B` | Brand teal. Links, section labels, rules on white, icon outlines |
| `--color-primary-dark` | `#1F5A5C` | Deep teal. Emphasis text on white, hover states, hero fallback |
| `--color-primary-tint` | `#EAF3F3` | Very light teal. Optional soft section backgrounds |
| `--color-secondary` | `#7AAFB0` | Light teal. Accents on dark backgrounds (labels, icons, hero subtitle) |
| `--color-accent` | `#C9A55C` | Warm gold. Small highlights on dark backgrounds only (contact labels, rule, hover) |
| `--color-dark` | `#141414` | Contact section background |
| `--color-dark-2` | `#1e1e1e` | Footer background |
| `--color-text` | `#1A1A1A` | Body and headings on white |
| `--color-text-muted` | `#6B6B6B` | Paragraph text on white |
| `--color-bg` / `--color-white` | `#ffffff` | Page background / white text |
| `--color-border` | `#e8eaea` | Hairlines on white |
| `--color-on-dark`, `-strong`, `-muted` | white at 75% / 92% / 60% | Text on dark backgrounds |

### Contrast (WCAG AA needs 4.5:1 for normal text, 3:1 for large text and icons)

| Pair | Ratio | Use for text? |
|---|---|---|
| primary on white | 5.0 | Yes |
| primary-dark on white | 7.9 | Yes |
| primary on tint | 4.5 | Yes |
| muted on white | 5.3 | Yes |
| secondary on `#141414` | 7.5 | Yes |
| accent on `#141414` | 7.9 | Yes |
| secondary or accent on white | 2.3 to 2.5 | **No.** Decorative only |
| primary on `#141414` | 3.7 | Large text and icons only |

### Rules

- Never hardcode a color in a component. Add a token to `:root` first, then update this table.
- Gold is an accent: keep it to a few small elements per screen.
- Teal-on-white for light sections, light teal and gold on the dark sections.

## Typography

- Font: **Inter**, self-hosted in `assets/fonts/` (variable weight 300 to 700, normal and italic, latin).
- Weights in use: 300 (large light text), 400 (body), 500 (labels, emphasis), 600 (small caps labels), 700 (headings).
- Fluid sizes with `clamp()`:
  - Hero headline: `clamp(2.8rem, 6vw, 5.5rem)` (smaller on mobile, see the 860px rule)
  - Section title: `clamp(1.6rem, 2.5vw, 2.2rem)`
  - Body: `clamp(1rem, 0.9rem + 0.35vw, 1.125rem)`, line-height 1.8. About text fills its column so its right edge lines up with the header nav; legal pages (privacy, 404) keep a centered 720px text column
- Small labels: `0.7rem` to `0.72rem`, uppercase, letter-spacing `0.14em` to `0.18em`.

## Layout and spacing

- Mobile first. Base styles are phone styles; `min-width` queries add desktop styles.
- Breakpoints: `860px` (nav hides, grids stack) and `540px` (tighter padding).
- `.container`: max width 1160px, side padding 48px (28px under 860px, 20px under 540px). The header uses it too so the logo aligns with content.
- Section padding: 72px top and bottom on desktop, 48px on phones (contact: 48px and 32px).
- Check every change at 375px, 768px and 1280px before review.

## Components

- **Section label + rule:** small uppercase label above a 40px by 2px rule. Teal on white, light teal on dark. The contact rule is gold.
- **Hero:** grayscale photo, one screen tall minus `--hero-peek` (140px) so the About section shows below it and signals scrolling; dark gradient, white headline (light and bold italic), light-teal subtitle.
- **Contact item:** 44px circular icon (teal outline, light-teal stroke) beside a gold uppercase label and a white value. Links turn gold on hover.
- **Footer:** centered wordmark, disclaimer, Privacy Policy link, copyright, version.
- Hover and focus changes use `--transition` (0.25s ease). Respect the 4.5:1 contrast rule in every state.

## Accessibility and motion

- Reduced motion: the scroll arrow bounce, smooth scrolling and transitions are switched off for visitors who ask for it (`prefers-reduced-motion`). Any new animation must be covered by that rule.
- Header links are teal (5.0:1 on white), semibold, with a light-teal underline that turns deep teal on hover and keyboard focus, so they read as clickable.
- Header on phones shows the logo and a teal **Contact** link; **About** appears from 861px up.
- Hero uses `100svh` (with `100vh` fallback) so it does not jump on iOS Safari.
- The 404 page (`404.html`) reuses the legal page layout with centered text; keep it `noindex`.
- Favicons and app icons always sit on a white tile (never transparent), so they stay readable in dark browser themes.

## Imagery

- Photos: WebP with JPEG fallback, two sizes (1280px for phones, 1920px for desktop). Keep each under about 200 KB.
- Share image: `assets/og-image.jpg`, 1200 by 630.
- Content images need descriptive `alt` text; decorative ones use `aria-hidden="true"` or empty alt.

## Changing the design

1. Prefer existing tokens. Need a new color? Add it to `:root`, then to the palette table above, and check contrast.
2. Build for 375px first.
3. Take before and after screenshots at 375px and 1280px for review.
4. Update this file in the same pull request if a rule here changes.
