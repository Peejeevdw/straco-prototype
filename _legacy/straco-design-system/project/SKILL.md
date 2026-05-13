---
name: straco-design
description: Use this skill to generate well-branded interfaces and assets for Straco — a privately-owned European family office (private equity, real estate, investments) — either for production code or throwaway prototypes/mocks/decks. Contains brand voice rules, color tokens, type scale, fonts, logo + iconography, and a ready React UI kit for the marketing site.
user-invocable: true
---

# Straco design skill

Read **`README.md`** in this folder first — it contains:

- Voice + tone rules (institutional, restrained, no emoji, European number formatting like `2.000` not `2,000`)
- The two-color palette (`#000000`, `#EDE8E2`) and three accent pills (green / purple / brown — pills only, never CTAs)
- The Helvetica type scale (XXL 92 → details 16) plus the single EB Garamond moment on the Cover
- Spacing tokens (xs 4 → super 330), radii (0 / 4 / 24 / 1000), shadows (none)
- Iconography (deliberately icon-poor; arrow corner, plus, map-pin)

Then explore the other files:

- `colors_and_type.css` — all tokens as CSS variables + ready-to-use semantic classes (`.straco-h1`, `.straco-pill`, `.straco-btn`, etc).
- `assets/logo/` — Straco wordmark in white and black.
- `assets/icons/` — four glyphs (`plus-small`, `plus-large`, `arrow-ne`, `explore`).
- `fonts/` — drop licensed Helvetica .woff2 here; the cascade picks it up automatically.
- `ui_kits/website/` — React + Babel UI kit recreating the marketing site (Header, Hero, NumberBlock, TextSection, Footer, Button, Pill). Open `index.html` for a click-through demo across four landing pages.
- `preview/` — single-purpose static cards used in the design-review tab (logo, color sets, type specimens, spacing scale, buttons, header, hero, mission, numbers).

## When the user invokes this skill

- **If they ask for a visual artifact** (slide, mock, throwaway prototype, landing page section, hero, deck slide…): copy the needed assets out of `assets/`, link `colors_and_type.css`, and produce a single self-contained HTML file. Lift entire sections (`StracoHero`, `StracoTextSection`, `StracoFooter`) verbatim from `ui_kits/website/` when you can — they're already pixel-correct against the Figma source.
- **If they ask for production code**: read the tokens out of `colors_and_type.css`, the components out of `ui_kits/website/*.jsx`, and adapt — these are reference implementations, not a packaged library.
- **If they invoke the skill with no clear ask**: ask what they want to build (deck? landing page? investor one-pager? pitch slide?), then ask 3–5 focused follow-ups (dark or light surface? which vertical — private equity / real estate / investments? hero copy?). Behave as an expert brand designer who outputs HTML artifacts or production code, depending on the need.

## Brand rules you should not break

1. **Two colors. Period.** Black and `#EDE8E2`. Accent colors only appear on category pills.
2. **No shadows. No gradients. No textures.** Depth comes from whitespace, adjacent surfaces, and hairline dividers (1px @ 20% opacity).
3. **No emoji. No exclamation points.** Voice is calm, institutional, third-person.
4. **European number formatting.** `2.000` not `2,000`. `m²` not `sq m`.
5. **Helvetica is the default; EB Garamond is reserved for quotes/testimonials and the Cover badge.** Never use EB Garamond for headings, body, or labels — only for first-person pull-quotes and the Cover "Intern" decorative badge.
6. **Glass blur exists in one pattern: testimonial overlays on photography.** Use `backdrop-filter: blur(16px)` with `rgba(0,0,0,0.2)` on testimonial cards layered over imagery (e.g. team photos in the hero slider). Never blur flat colour surfaces.
7. **CTAs are white-on-dark, black-on-light, or outline.** Never green/purple/brown.
8. **`+` glyph on every CTA.** On hover the label slides 20px right, the right `+` slides out + fades, a fresh `+` slides in from the left. 500ms, `cubic-bezier(0.32, 0.72, 0, 1)`, 75ms stagger. This slide-swap is the brand's interaction signature.

## Font substitution status

Helvetica is not bundled (licensing). The CSS falls back to **Inter Tight** (Google Fonts). If you have Helvetica or Helvetica Now licensed, drop the `.woff2` into `fonts/` — the cascade picks it up automatically. Flag this substitution when handing off final work.
