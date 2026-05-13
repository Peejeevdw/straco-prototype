// TextSection.jsx — Source: /Styleguide/components/TextSection
// Off-white surface with eyebrow + large 52px title + body + outline CTA.

function StracoTextSection({
  eyebrow = "Our mission",
  title = "Straco is a privately owned family office with a long-term perspective.",
  body = "We invest across private equity, real estate and selected investments. Our approach is entrepreneurial, hands-on and discreet, working closely with founders and partners. We focus on building and supporting businesses over time.",
  ctaLabel = "About Straco",
  onCta,
}) {
  return (
    <section
      style={{
        background: "var(--c-bg-light)",
        color: "var(--c-fg-on-light)",
        padding: "200px 94px 120px",
        display: "flex",
        justifyContent: "space-between",
        gap: 64,
        fontFamily: "var(--font-sans)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 778 }}>
        <div style={{ fontSize: 16, lineHeight: 1.5 }}>{eyebrow}</div>
        <h2 style={{ fontSize: 52, lineHeight: 1.1, fontWeight: 400, margin: "4px 0 0" }}>{title}</h2>
        <p style={{ fontSize: 24, lineHeight: 1.5, color: "var(--c-black-muted)", margin: 0 }}>{body}</p>
      </div>
      {ctaLabel && (
        <div style={{ paddingTop: 4 }}>
          <StracoButton variant="outline" onClick={onCta}>{ctaLabel}</StracoButton>
        </div>
      )}
    </section>
  );
}

Object.assign(window, { StracoTextSection });
