// Hero.jsx — Source: /Styleguide/components/HeroDekstop (+ /Styleguide/General-components "Hero dekstop")
// Pill + headline + lede, two-column "What we do" / "Investment focus", optional number row.

function StracoHero({
  pillKind = "private-equity",
  pillLabel = "private equity",
  title = "Active partnerships for long-term growth",
  lede = "Straco's private equity team partners with ambitious founders and management to support sustainable value creation and long-term growth in European businesses.",
  columns = [
    { eyebrow: "What we do", body: "We combine strategic insight with operational engagement to accelerate development and deliver durable outcomes across multiple market cycles." },
    { eyebrow: "Investment focus", body: "European businesses where active partnership and operational expertise can drive sustainable value creation over the long term." },
  ],
  numbers = null,
}) {
  return (
    <section
      style={{
        background: "var(--c-bg-dark)",
        color: "var(--c-fg-on-dark)",
        padding: "260px 94px 120px",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 100, maxWidth: 1540, margin: "0 auto" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
            <StracoPill kind={pillKind}>{pillLabel}</StracoPill>
            <div style={{ height: 1, flex: 1, background: "var(--c-off-white-faint)" }} />
          </div>
          <h1 style={{ fontSize: 92, lineHeight: 1, fontWeight: 400, margin: 0, maxWidth: 1279 }}>{title}</h1>
          <p style={{ fontSize: 24, lineHeight: 1.5, color: "var(--c-off-white-muted)", margin: 0, maxWidth: 1279 }}>
            {lede}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 200, padding: "48px 0" }}>
          {columns.map((c, i) => (
            <div key={i}>
              <div style={{ fontSize: 24, lineHeight: 1, letterSpacing: "1px", marginBottom: 25 }}>{c.eyebrow}</div>
              <div style={{ fontSize: 19, lineHeight: 1.5, color: "var(--c-off-white-muted)", maxWidth: 540 }}>{c.body}</div>
            </div>
          ))}
        </div>

        {numbers && <StracoNumberBlock items={numbers} />}
      </div>
    </section>
  );
}

Object.assign(window, { StracoHero });
