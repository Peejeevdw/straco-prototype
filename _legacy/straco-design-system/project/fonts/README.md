# Fonts

The Straco design system uses two faces:

| Family | Where | Status |
|---|---|---|
| **Helvetica / Helvetica Neue** | All UI + display (XXL/XL/M titles, intro, body, details, label, button, number) | **Not bundled.** Helvetica is not free. CSS falls back to `Helvetica Neue → Arial → Inter Tight`. **Please drop a `.woff2` here if licensed.** |
| **EB Garamond** | Only the "Intern" badge on the Cover frame | Loaded from Google Fonts via `@import` in `colors_and_type.css` |

## To add Helvetica

1. Save your licensed `Helvetica-Regular.woff2` and `Helvetica-Light.woff2` here.
2. Append the following to the top of `colors_and_type.css`:

```css
@font-face {
  font-family: "Helvetica";
  src: url("./fonts/Helvetica-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Helvetica";
  src: url("./fonts/Helvetica-Light.woff2") format("woff2");
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
```

The cascade `--font-sans` already prefers `Helvetica Neue` then `Helvetica`, so the swap is automatic.

## Substitution flag

Until Helvetica is licensed, the system renders in **Inter Tight** (a similar grotesque, free on Google Fonts). This is a deliberate substitution and should be flagged on any final hand-off.
