// Pill.jsx — category label. Source: /Styleguide/components/Property1PrivateEquity
const STRACO_PILL_COLORS = {
  "private-equity": "var(--c-accent-green)",
  "real-estate":    "var(--c-accent-purple)",
  "investments":    "var(--c-accent-brown)",
};

function StracoPill({ kind = "private-equity", children }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 32,
        padding: "4px 14px",
        borderRadius: 24,
        background: STRACO_PILL_COLORS[kind],
        color: "var(--c-off-white)",
        fontFamily: "var(--font-sans)",
        fontSize: 16,
        lineHeight: 1.5,
        letterSpacing: "1px",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

Object.assign(window, { StracoPill });
