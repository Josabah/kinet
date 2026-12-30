# DESIGN.md

## Scene & Theme
- User / setting / light: A founder or product leader evaluating Kinet on a laptop or phone during the workday, comparing engineering credibility and real shipped work -> Light-first mode (`Paper` canvas, `Ink` typography, `Mist` alternating bands, `Ink` closing footer for room-to-room pacing).
- Brand personality: Precise, restrained, engineered. Quietly confident without startup hype, template gimmicks, or fabricated claims.
- Color strategy: Restrained (tinted neutrals carry 92%+ of the screen; `Signal` indigo stays sparse and functional at under 8% visual weight, reserved for active states, focus rings, and key indicators).

## Tokens (OKLCH, preserving Kinet palette — no pure #000)
- Surface base (`Paper`): `oklch(98.4% 0.004 90)` (`#faf9f5` warm paper — lets crisp `#ffffff` raised cards lift naturally without heavy borders)
- Surface alt (`Mist`): `oklch(96.6% 0.005 258.3)` (`#f2f4f7` cool-tinted room band for alternating rhythm)
- Surface raised (`Card`): `oklch(99.7% 0.002 90)` (elevated sheets and screenshots)
- Surface dark (`Ink` footer): `oklch(21.0% 0.034 263.4)` (`#101828` deep tinted navy-charcoal with subtle SVG grain)
- Ink primary (`Heading`): `oklch(21.0% 0.034 263.4)` (`#101828`)
- Ink body (`Graphite`): `oklch(44.2% 0.035 257.8)` (`#475467`)
- Ink muted: `oklch(53.0% 0.032 265.1)` (tuned for clear AA contrast on Paper & Mist)
- Signal (`Accent`): `oklch(43.0% 0.199 271.3)` (`#2f39ba` — active tabs, focus rings, rare functional accents)
- Destructive (`Error`): `oklch(57.6% 0.209 29.5)` (`#d92d20`)
- Success: `oklch(49.9% 0.117 157.1)` (`#067647`)
- Hairline border: `oklch(21.0% 0.034 263.4 / 0.09)` (used sparingly between rows and outer frames — never nested)

## Typography
- Display / Headings: `Plus Jakarta Sans` (500/600/700 — existing Kinet type system)
- Body / UI text: `Geist Sans` (400/500/600 — existing Kinet type system)
- Mono (code, indices, IDs only): `JetBrains Mono` (400/500)
- Scale: Modular `1.25×` jump (`14 / 16 / 20 / 25 / 31 / 39 / 49 / 61px`, `tabular-nums` on every step index, percentage, and numeric value)
- Headings: `text-wrap: balance`, `font-optical-sizing: auto`, `letter-spacing: -0.025em` on display sizes, `line-height: 1.06–1.12`
- Body: `text-wrap: pretty`, `45–68ch` measure (`max-w-prose`), `line-height: 1.5–1.55`
- Short uppercase labels: `+0.08em` letter-spacing, never cramped

## Icons & Imagery
- Library: `lucide-react` at `stroke-width: 1.5` (matching uniform light stroke weight) plus official brand marks for real technologies. Zero emojis. Zero sparkle icons. Zero spinning conic-gradient pills.
- Imagery: Real shipped product screenshots from `public/projects/*` framed with concentric radii and disciplined cropping. Replace generic wireframe SVG illustrations where real product evidence speaks stronger. Never draw decorative vector landscapes or blobs.

## Depth & Motion
- Light mode elevation: Two-part shadow (`0 1px 2px` tight ambient + `0 12px 32px -12px` soft cast) + `inset 0 1px 0 oklch(100% 0 0 / 0.7)` top edge highlight.
- Dark surfaces (`Footer`): subtle inline SVG `feTurbulence` grain (`opacity: 0.035`) and soft top hairline `oklch(100% 0 0 / 0.08)` — never flat digital drywall.
- Radii: Concentric only (`outer = inner + padding`). Example: `24px` outer frame = `12px` inner screenshot + `12px` padding.
- Motion motif: One crisp, quiet physical behavior — `--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1)`.
  - Interactive UI transitions: `125–220ms`, button `:active` press `scale(0.97)`, enter from `scale(0.95)` (never `0`) with `transform-origin` anchored to trigger.
  - Service tabs: shared sliding `layoutId` pill highlight for immediate tactile feedback.
  - Validation feedback: brief horizontal shake (`x: [0, -6, 6, -4, 4, 0]`) on error while preserving user input.
  - Respect `prefers-reduced-motion: reduce`. Animate `transform` / `opacity` only.

## Layout Laws
- Non-linear 4/8pt spacing scale; `gap` over child margins.
- One shared container width (`max-w-6xl`, `px-6`) across main landing sections and consistent vertical axes.
- Inner gap `<` outer gap on every form field, card, and section header.
- Hero CTA gets generous breathing room (`≥ 2×` subheadline gap).
- Header `Contact us` button uses `.btn-primary` (compact height/padding) to stay visually and interactively consistent with the Hero `Discuss your product` button, per explicit owner direction.
- Zero nested cards inside cards. Delete routine status pills and grid-paper backgrounds behind forms.
- Zero arrows (`→`) on internal buttons; save directional icons for external links or explicit directional steps (`Back`).
- Sentence case consistently across section headings.

## Protected Elements
- Existing Kinet logo lockup (`/kinet-logo-lockup.svg`) and favicon construction.
- Real client case studies and factual outcomes in `src/data/projects.ts` (never fabricate metrics, awards, or testimonials).
- Intentional hero architectural framing grid (`.hero-field`), refined so it frames the edges calmly without competing with the headline.
- Existing routes, SEO metadata/JSON-LD, FAQ schema parity, and Contact API contract (`/api/contact`).
