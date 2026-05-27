# Straco Design System

A design system for **Straco**, a privately-owned European family office. This system was built from a Figma source file ("Straco UI design (Test Claude design).fig") covering the Cover, Styleguide (Tokens, Typography, General Components), and a Test Design page. The accompanying brand logo (`STRACO-LOGO.svg`) was provided as a wordmark + orbital monogram.

> This package is intended for designers, agents, and developers building marketing surfaces and lightweight investor-facing material for Straco. It is **not** a production engineering system — there is no shipped codebase or component library, only the Figma reference.

---

## About Straco

Straco is a privately-owned family office with a long-term perspective. They invest across three verticals:

- **Private Equity** — partnering with founders and management on European businesses to support sustainable value creation and long-term growth.
- **Real Estate** — projects in development across multiple markets (the Figma uses placeholder counters like "300.000 m² in development").
- **Investments** — a selective book of investments, described as "entrepreneurial, hands-on and discreet."

Offices are in **Ghent (Belgium)** — *Rijvisschestraat 122 B 9052 Ghent* — and **Amsterdam (NL)** — *Apollolaan 151 1077 AR Amsterdam*.

The Figma is single-product: a corporate marketing **website**, in desktop + mobile breakpoints, with a dark and light treatment.

## Sources

| Source | Where | Notes |
|---|---|---|
| Figma file | `Straco UI design (Test Claude design).fig` | Mounted; pages = Cover, Styleguide, Design |
| Logo asset | `uploads/STRACO-LOGO.svg` | Vector wordmark with orbital monogram |

The Figma's `Styleguide` page contains three sub-sections we treat as canonical:

1. **Tokens** — color, fontSize, spacing variables.
2. **Typography** — eight named text styles.
3. **General components** — button states, menu items, header, label pills, hero (desktop + mobile), footer (4 variants), text section.

---

## Quick index

| File | Purpose |
|---|---|
| `README.md` | This file. Brand + system overview. |
| `colors_and_type.css` | All tokens — base color/type variables + semantic CSS class helpers. |
| `SKILL.md` | Agent skill manifest (Claude Code compatible). |
| `fonts/` | Webfont files. (Helvetica fallback stack; see Type Substitutions.) |
| `assets/logo/` | Straco wordmark in white + black. |
| `assets/icons/` | Arrow + map-pin glyphs extracted from Figma. |
| `preview/` | Static HTML cards rendered into the Design System tab. |
| `ui_kits/website/` | High-fidelity recreation of the Straco marketing site (desktop + mobile views). |

---

## Content Fundamentals

**Voice.** Calm, institutional, third-person. Reads like a quiet family-office prospectus, not a startup landing page. No exclamation marks anywhere in the source. No exhortation, no growth-hacker copy, no emoji.

**Person.** "We" for Straco, "you" for the reader — but sparingly. The site frequently lets a sentence stand without addressing anyone:

> *"Straco's private equity team partners with ambitious founders and management to support sustainable value creation and long-term growth in European businesses."*

**Casing.**

- Page headers — sentence case ("Active partnerships for long-term growth").
- Eyebrows / kicker labels — sentence case ("Contact us", "What we do", "Our mission").
- The category **pills** are uppercase / small-caps in tone ("INVESTMENTS", "Real estate", "private equity"), letter-spaced by `+1px`. Casing is mixed in the source but the visual is the **tracked letter-spacing**, not the casing — apply `letter-spacing: 1px` and a consistent case treatment per pill family.
- Navigation items — Title Case ("Private Equity", "Investments", "Team", "About Straco", "News & Press").
- Button labels — sentence case ("Get in touch", "Submit", "About Straco").

**Punctuation.** Curly typographic apostrophes (`'`). European number formatting with a dot as the thousands separator: **`2.000`, `300.000`, `12.000`** — never commas. The Figma renders these as huge `92px` Light numerals next to small labels like "Projects in development", "m² in development", "years of experience".

**Vibe.** Restrained, monochrome, generous whitespace, big numbers, very-large display type. The opposite of dense. No emoji, no exclamation, no emoji-as-bullet, no marketing buzzwords. When in doubt, say less.

**Specific copy examples (verbatim from Figma).**

- Hero kicker: a pill — "private equity" / "Real estate" / "INVESTMENTS"
- Hero title: "Active partnerships for long-term growth"
- Mission kicker: "Our mission"
- Mission title: "Straco is a privately owned family office with a long-term perspective."
- Footer eyebrow: "Contact us"
- Footer title: "Let's discover how we can help you"
- CTA labels: "Get in touch", "About Straco", "Submit"
- Form fields: "First name", "Last name", "E-mailadres", "Your message" (note the Dutch spelling — Straco is Belgo-Dutch).

---

## Visual Foundations

**Palette.** Two-color core, three-color accent system. No gradients. No tints beyond opacity.

| Token | Hex | Use |
|---|---|---|
| `--c-bg-dark` | `#000000` | Hero / footer dark surfaces, page bg in dark mode |
| `--c-bg-light` | `#EDE8E2` | Off-white page background, light footer, button fill |
| `--c-fg-on-dark` | `#EDE8E2` | All text on black surfaces |
| `--c-fg-on-light` | `#000000` | All text on off-white surfaces |
| `--c-fg-muted-light` | `rgba(237,232,226,0.5)` | Body copy / secondary text on dark |
| `--c-fg-muted-dark` | `rgba(0,0,0,0.4)` | Body copy / secondary text on light |
| `--c-stroke-on-dark` | `rgba(237,232,226,0.2)` | Hairline dividers on dark |
| `--c-stroke-on-light` | `rgba(0,0,0,0.2)` | Hairline dividers on light |
| `--c-surface-card-dark` | `#ffffff0f` (`rgba(255,255,255,0.06)`) | Pillar / category card surface on dark (Real Estate, Private Equity, Investments) |
| `--c-accent-green` | `#29360C` | "Private Equity" pill, dark forest green |
| `--c-accent-purple` | `#4F182E` | "Real Estate" pill, deep mulberry |
| `--c-accent-brown` | `#4B1C00` | "Investments" pill, deep umber |

The accent colors **never appear as backgrounds or borders for cards or buttons** — only on the small rounded category pills. CTAs are always one of black-fill, off-white-fill, or off-white-fill-with-1px-black-border.

**Typography.** A two-family system: **Helvetica** (display + UI) and **EB Garamond** for the Cover "Intern" label and for **quotes / testimonials**. EB Garamond is the brand's serif voice — reserved for first-person voice in pull-quotes, never used for headings, body, or labels. Roboto appears only inside the Styleguide *table chrome* — it is not a user-facing brand face.

| Style | Family | Size (Desktop / Mobile) | Leading | Tracking |
|---|---|---|---|---|
| XXL Title | Helvetica Regular | 92 / 48 | 100% | 0 |
| XL Title | Helvetica Regular | 56 / 28 | 100% | 0 |
| Medium Title | Helvetica Regular | 24 / 20 | 100% | 1px |
| Intro | Helvetica Regular | 24 / 18 | 150% | 0 |
| Body | Helvetica Regular | 18 / 18 | 150% | 0 |
| Details | Helvetica Regular | 16 / 14 | 150% | 0 |
| Label / Form input / Button | Helvetica Regular | 16 / 14 | 150% | 0 (1px on labels/pills) |
| Big Number | Helvetica **Light** | 64 / 48 | 100% | 0 |
| Quote / Testimonial | EB Garamond Regular | 32 / 20 | 110% | 1px |

> **Substitution:** Helvetica is not free. We provide a Google-Fonts fallback (`Helvetica Neue, Arial, "Inter Tight"`). If you can ship Helvetica Now / Neue locally, drop the .ttf into `fonts/` and the cascade will pick it up. **Please confirm whether you have Helvetica licensed.**

**Spacing scale (from `Tokens`).**

| Token | Value (px) | Use |
|---|---|---|
| `--space-xs` | 4 | Hairline gaps inside pills, between adjacent inline elements |
| `--space-m` | 24 | Section internal gutter |
| `--space-outer` | 94 | Horizontal page padding on desktop (1728px frames) |
| `--space-l` | 120 | Large vertical gap between sections |
| `--space-super` | 330 | Hero top-padding on text sections — *"super spacing"* |

The "Super" spacing is the system's signature: hero/text sections sit `330px` from the top of their containing dark block, with a `120px` bottom. This is what gives Straco its slow, expensive feel.

**Border radii.** Three radii only.

- `4px` — buttons, form chips.
- `24px` (pill) — category pills.
- `1000px` (capsule) — the cover "Intern" badge.
- `0px` — everything else (no card rounding, no image rounding, no panel rounding).

**Borders & dividers.** Hairline. `1px` solid in `rgba(0,0,0,0.2)` on light, `rgba(237,232,226,0.2)` on dark. Form fields are bottom-bordered only (`1px` black or off-white) — no boxed inputs, no rounded inputs. The Figma marks component bounding boxes with a `1px dashed rgb(138,56,245)` purple — this is **annotation only**, never ship it.

**Shadows.** None. There are zero box-shadows in the system. Depth is signalled by adjacent colour blocks (off-white block stacked next to black block), generous whitespace, and absolute size of the numeric display.

**Imagery & backgrounds.** Flat colour blocks. No textures, no patterns, no grain, no gradients. The Figma has placeholder rectangles in `#EDE8E2` where a hero photo presumably belongs — we treat these as **photo slots** in the UI kit and recommend warm, desaturated architectural / landscape photography (no people; subdued European light) when filled.

**Animation.** Unspecified in source. We assume a Straco-appropriate motion vocabulary: **slow fades** (300–500ms, ease-out), subtle 8–16px upward translates on enter, no bounce, no spring. Buttons should *not* scale on hover.

**Hover states.**

- **Buttons** carry the **slide-swap signature**: the label slides 20px right, the right-hand `+` glyph slides off and fades, and a new `+` slides in from the left. 500ms, `cubic-bezier(0.32, 0.72, 0, 1)`, 75ms stagger. Press scales to `0.955`.
- **Nav items** carry the **rotate-and-underline signature**: the trailing `+` rotates 45° (becoming an ×) and an off-white underline animates from 0 → 100% width. Rotation 300ms, underline 400ms, same `cubic-bezier(0.32, 0.72, 0, 1)` easing. Active items stay underlined.
- Apart from those two, opacity-based hover (`opacity: 0.7`) for inline links is the safe default.

**Press states.** Not designed. Use `opacity: 0.55` momentary while pressed; do not shrink, do not change colour.

**Layout rules.** Desktop max-width `1728px` content frame, `94px` horizontal page padding, `74px` top/bottom for sections — except hero, which uses `260–330px` top padding. Mobile breakpoint `393px` wide, `24px` horizontal padding.

**Transparency & blur.** Transparency is used for **text muting** (40% opacity), **pillar card surfaces** on dark (6% pure white — `#ffffff0f`), and **divider strokes** (20% opacity). Backdrop blur is allowed in one specific pattern: a **glass overlay card** sitting on top of photography or video, using `backdrop-filter: blur(16px)` with `rgba(0,0,0,0.2)` fill — used for testimonial captions over team / portrait imagery in the hero slider. Do not use blur on flat colour surfaces or as a decorative wash.

**Imagery treatment.** *Unconfirmed* — Figma uses solid placeholders, not photography. Recommended treatment: warm, slightly desaturated, no heavy grain, no colour pop, photographer's gaze on architecture or landscape over portrait.

---

## Iconography

This system is **deliberately icon-poor**. The Figma contains exactly three icon glyphs, all extremely simple:

1. **Plus `+` (small)** — Two 1px strokes crossing at center. Used as the glyph on every CTA button (right of label by default, sliding in from the left on hover). Rendered as a `1px × 9px` vertical at x=4 and a `9px × 1px` horizontal at y=4. Size baseline: `9 × 9`.
2. **Plus `+` (large)** — `10.849 × 10.869` plus-sign, same construction at a larger scale, used as a leading glyph on the big-number counters.
3. **Map-pin / explore** — A small "explore" SVG, 20×20, used next to office addresses in the mobile footer.

No icon font. No emoji. No Unicode glyphs (other than `²` in "m²" and the curly apostrophe). No use of Material/Lucide/Heroicons in the source.

**Approach for designers:** when you need an icon that doesn't exist in the source, prefer a **single hairline 1px stroke** in `currentColor`, drawn at 9×9 or 20×20 to match the existing glyphs. Reach for **Lucide** (`stroke-width: 1.25`) as the *closest CDN match* if you must — and flag the substitution.

Icons live in `assets/icons/`.

---

## Type substitutions — please confirm

- **Helvetica** is the entire UI face. No font file was bundled. We have set up the CSS to fall back through `Helvetica Neue → Arial → Inter Tight (Google Font, 400/300)`. **If you have Helvetica or Helvetica Now licensed for this brand, please drop the `.woff2` into `fonts/` and we'll pick it up.**
- **EB Garamond** is used once (Cover, the "Intern" label). It is free on Google Fonts; we load it from there.

---

## How to use this system

1. Link `colors_and_type.css` at the top of your HTML.
2. Use the CSS variables — `var(--c-bg-dark)`, `var(--type-xxl)`, etc.
3. For full sections, lift directly from `ui_kits/website/` (Hero, Footer, Header, TextSection, NumberBlock).
4. Keep one rule above all others: **less is more**. Black, off-white, three accent pills, Helvetica, lots of space. That's the brand.
