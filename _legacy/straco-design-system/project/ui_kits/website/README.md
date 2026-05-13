# Website UI Kit

A high-fidelity click-through recreation of the Straco marketing site, built directly from the Figma source (`/Styleguide` and `/Design/Test-page`).

## What's here

| File | What it is |
|---|---|
| `index.html` | Entry point. Loads React + Babel + every JSX component below, then mounts `<App />`. Open this to see the live click-through. |
| `App.jsx` | The page-level demo. Holds nav state, contains content for four landing pages: **Home, Private Equity, Real Estate, Investments**. Click the header nav to switch. |
| `Header.jsx` | Dark site header with logo, hairline divider, six nav items and the white "Get in touch" CTA. |
| `Hero.jsx` | The signature Straco hero: pill + hairline divider + 92px headline + 24px lede + two-column "What we do / Investment focus". |
| `TextSection.jsx` | Off-white surface with eyebrow + 52px mission title + body + outline CTA. (The "Our mission" block.) |
| `NumberBlock.jsx` | Row of Helvetica Light counters with leading `+` glyph and small label. |
| `Footer.jsx` | Dark footer with "Let's discover…" title, two office address blocks, a four-field contact form (floating labels, underline only), Submit button, logo + privacy line. |
| `Button.jsx` | Three button variants (white / black / outline). Implements the signature hover where the arrow flips from the right of the label to the left. |
| `Pill.jsx` | Category pill (Private Equity green / Real Estate purple / Investments brown). |

## Component-to-source map

| Component | Figma source |
|---|---|
| `StracoHeader` | `/Styleguide/General-components` → "header" frame (Property 1 = Deskrop / Mobile) |
| `StracoHero` | `/Styleguide/components/HeroDekstop` + the "Hero dekstop" frame in `General-components` |
| `StracoTextSection` | `/Styleguide/components/TextSection` |
| `StracoNumberBlock` | `/Styleguide/General-components/Container.jsx` (the "Numbers" row in the hero) |
| `StracoFooter` | `/Styleguide/General-components/Footer.jsx` (dark variant) |
| `StracoButton` | `/Styleguide/components/Property1DefaultType*` + `Property1HoverType*` |
| `StracoPill` | `/Styleguide/components/Property1PrivateEquity` (extended to Real Estate + Investments accents) |

## What's deliberately omitted

The Figma's `Cover` page contains a single decorative title slide ("Website design" + "Intern" badge in EB Garamond). It's a Figma file-cover, not a real product surface, so it's not in the kit.

Mobile breakpoints exist in the Figma (393px-wide frames for header, hero and footer). The kit ships desktop only for now — drop a request and we'll add `<StracoHeaderMobile>` etc.

The Figma also has placeholder rectangles for hero photography (`#EDE8E2` blocks). The kit treats imagery as a separate concern — drop a real photo into the markup when you wire this up to a CMS.

## How to use one component standalone

```jsx
<StracoHero
  pillKind="real-estate"
  pillLabel="Real estate"
  title="Buildings that hold their value across generations."
  lede="Our real estate team develops and operates assets across the Benelux…"
  columns={[
    { eyebrow: "What we build",  body: "…" },
    { eyebrow: "How we operate", body: "…" },
  ]}
/>
```

All copy and color tokens come from `colors_and_type.css` two folders up — link it once at the top of your page and everything below inherits.
