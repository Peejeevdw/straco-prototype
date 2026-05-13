// NumberBlock.jsx — Source: /Styleguide/General-components/Container.jsx + footer "Numbers"
// Big Helvetica Light counter with leading + glyph + small label.

function StracoNumberBlock({ items = [], on = "dark" }) {
  const fg = on === "dark" ? "var(--c-off-white)" : "var(--c-black)";
  const muted = on === "dark" ? "var(--c-off-white-muted)" : "var(--c-black-muted)";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 32,
        fontFamily: "var(--font-sans)",
        color: fg,
        flexWrap: "wrap",
      }}
    >
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-end", gap: 17 }}>
          {it.plus !== false && (
            <span style={{ width: 11, height: 11, marginBottom: 8, color: fg, display: "inline-block" }}>
              <svg viewBox="0 0 11 11" width="11" height="11" fill="currentColor">
                <path d="M0 6.314V4.566h4.535V0h1.779v4.566h4.535v1.748H6.314v4.555H4.535V6.314H0Z" />
              </svg>
            </span>
          )}
          <span style={{ fontWeight: 300, fontSize: 64, lineHeight: 1 }}>{it.value}</span>
          <span style={{ fontSize: 16, lineHeight: 1.3, letterSpacing: "1px", color: muted, maxWidth: 110, marginBottom: 11 }}>
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { StracoNumberBlock });
