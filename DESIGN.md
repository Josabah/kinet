# DESIGN.md

## Scene & Theme
- User / setting / light: A founder or product leader evaluating Kinet on a laptop or phone during the workday -> **Intentional room-to-room mood switching**: deep atmospheric midnight navy (`#071124`) for the Hero, Contact, and Footer bookends, framing crisp warm Paper (`#FAF9F5`) / Mist (`#F3F4F6`) middle sections so real product screenshots read clearly without glare.
- Brand personality: Precise, engineered, high-contrast editorial. Confident and fast without startup hype or generic SaaS template clutter.
- Color strategy: **Committed bookends + Restrained reading bands.** Tinted neutrals carry 88–92% of light sections; Cobalt (`#1D4E9E`) provides atmospheric depth on dark canvases; Orange (`#FF5A00` on light, calmer `#FF6E26` for text accents on dark) marks primary actions, active states, and key highlights.

## Tokens (OKLCH + RGB bridges — no pure `#000`)
- Dark canvas (`Midnight Navy`): `oklch(17.5% 0.042 260)` (`#071124`)
- Dark elevation ramp (white overlay steps, not shadows):
  - Base canvas: `0%` (`#071124`)
  - Raised card (`.surface-card-dark`): `+4.5%` white overlay + `1px` top inset `0.09`
  - Inputs / unselected pills: `+6%` white overlay
  - Hover / active chrome: `+10%` white overlay
- Light surface base (`Paper`): `oklch(98.4% 0.004 90)` (`#FAF9F5`)
- Light surface alt (`Mist`): `oklch(96.6% 0.005 258.3)` (`#F3F4F6`)
- Light surface raised (`Card`): `oklch(99.8% 0.002 90)`
- Ink primary (`Heading`): `oklch(21.0% 0.034 263.4)` (`#101828`)
- Ink body (`Graphite`): `oklch(44.2% 0.035 257.8)` (`#475467`)
- Ink muted: `oklch(53.0% 0.032 265.1)` (`#606B7D`)
- Brand Orange (light / buttons): `oklch(67.2% 0.222 39.2)` (`#FF5A00`, hover `#E55100`)
- Brand Orange (dark-surface text accent): `oklch(71.5% 0.195 41)` (`#FF6E26` — dialed calmer so it does not vibrate on `#071124`)
- Cobalt (`Atmospheric glow`): `oklch(43.5% 0.145 258)` (`#1D4E9E`, electric rim `#2563EB`)
- Destructive (`Error`): `oklch(57.6% 0.209 29.5)` (`#D92D20`)
- Hairline border (light): `oklch(21% 0.034 263 / 0.06–0.10)`
- Hairline border (dark): `rgba(255, 255, 255, 0.09)`

## Typography
- Display / Headings: `Plus Jakarta Sans` (500/600/700/800 — deliberate continuity with existing Kinet brand identity)
- Body / UI text: `Geist Sans` (400/500/600, self-hosted variable `.woff2`)
- Mono (indices, timing pills, code, meta): `JetBrains Mono` (400/500)
- Scale: Modular `1.25×` jump (`16 / 20 / 25 / 31 / 39 / 49 / 61px`, `tabular-nums` on every figure, step index, and percentage)
- Headings: `text-wrap: balance`, `font-optical-sizing: auto`, `letter-spacing: -0.025em` to `-0.03em`, `line-height: 1.04–1.14`
- Body: `text-wrap: pretty`, `45–68ch` measure; `line-height: 1.5` on light, `1.6` on dark surfaces
- Short uppercase labels: `+0.06em` to `+0.10em` tracking

## Icons & Imagery
- Library: `lucide-react` at `stroke-width: 1.5–1.75` plus official brand marks for real technologies. Zero emojis. Zero sparkle icons. Zero drawn SVG landscapes.
- Imagery: Real shipped product screenshots (`public/projects/*`) framed with concentric radii and matched loading skeletons.

## Depth & Motion
- Light mode elevation: Two-part shadow (tight ambient + soft cast) + `1px` ring + `inset 0 1px 0` top highlight. Never stack Tailwind `border` or colored top stripes on top of `.surface-card`.
- Dark mode elevation: Step surface lightness upward via white overlays (`+4.5%` → `+6%` → `+10%`) + `inset 0 1px 0 rgba(255,255,255,0.09)`. Zero neon glow shadows.
- Radii: Strictly concentric (`outer = inner + padding`): `24px = 12px + 12px` on cards, `20px = 12px + 8px` on marquee cards.
- Motion motif: `--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1)`.
  - Interactive UI transitions `125–220ms`; `:active` press `scale(0.97)`; enter from `scale(0.95)` (never `0`).
  - Tech icon tooltips: brief initial delay, instant adjacent glide while hovering the strip.
  - Respect `prefers-reduced-motion: reduce`.

## Layout Laws
- Non-linear 4/8pt spacing scale; `gap` over child margins; shared `max-w-6xl` container across main sections.
- Inner gap `<` outer gap on every form field, card, and section header.
- **Max 1 filled primary orange button per viewport**: Header stays frosted dark glass over `#hero` and transitions to orange after scrolling past `#hero`; Contact keeps Cal.com booking as the sole filled orange button and steps `Send brief` to crisp white-on-dark contrast.
- Zero grid-paper backgrounds behind forms. Zero fake live/glowing dots. Zero arrows on internal buttons (`ArrowUpRight` only on external links).
