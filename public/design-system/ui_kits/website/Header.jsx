// Header.jsx — Source: /Styleguide/General-components, "header" frame
// Desktop variant. 1728-wide, dark.
// Nav items use the Figma Make slide-rotate interaction: + glyph rotates
// 45° to an × on hover, underline animates from 0 → 100% width.

function StracoNavItem({ label, active, onClick }) {
  const [hover, setHover] = React.useState(false);
  const open = hover || active;
  return (
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick && onClick(); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", flexDirection: "column", gap: 4, padding: 4,
        textDecoration: "none", cursor: "pointer", color: "var(--c-off-white)",
        fontFamily: "var(--font-sans)", fontSize: 16, lineHeight: 1.5,
      }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 11 }}>
        <span style={{ whiteSpace: "nowrap" }}>{label}</span>
        <span
          style={{
            position: "relative", width: 9, height: 9, flex: "0 0 9px",
            transform: hover ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform .3s cubic-bezier(0.32,0.72,0,1)",
            display: "inline-block",
          }}
          aria-hidden
        >
          <span style={{ position: "absolute", left: 4, top: 0, width: 1, height: 9, background: "currentColor" }} />
          <span style={{ position: "absolute", left: 0, top: 4, width: 9, height: 1, background: "currentColor" }} />
        </span>
      </span>
      <span style={{ position: "relative", height: 1, overflow: "hidden", alignSelf: "stretch" }}>
        <span
          style={{
            position: "absolute", left: 0, top: 0, height: 1, background: "var(--c-off-white)",
            width: open ? "100%" : "0%",
            transition: "width .4s cubic-bezier(0.32,0.72,0,1)",
          }}
        />
      </span>
    </a>
  );
}

function StracoHeader({ nav = NAV_ITEMS, current, onNavigate, onContact }) {
  return (
    <header
      style={{
        background: "var(--c-bg-dark)",
        color: "var(--c-fg-on-dark)",
        padding: "72px 94px",
        display: "flex",
        alignItems: "center",
        gap: 62,
        fontFamily: "var(--font-sans)",
      }}
    >
      <a
        href="#"
        onClick={(e) => { e.preventDefault(); onNavigate && onNavigate("home"); }}
        style={{ width: 182, height: 48, display: "block", flex: "0 0 182px" }}
      >
        <img src="../../assets/logo/straco-logo.svg" alt="Straco" style={{ width: "100%", height: "100%" }} />
      </a>
      <div style={{ height: 1, width: 100, background: "var(--c-off-white-faint)", flex: "0 0 100px" }} />
      <nav style={{ display: "flex", gap: 32, flex: 1 }}>
        {nav.map((item) => (
          <StracoNavItem
            key={item.id}
            label={item.label}
            active={current === item.id}
            onClick={() => onNavigate && onNavigate(item.id)}
          />
        ))}
      </nav>
      <StracoButton variant="white" onClick={onContact}>Get in touch</StracoButton>
    </header>
  );
}

const NAV_ITEMS = [
  { id: "private-equity", label: "Private Equity" },
  { id: "real-estate",    label: "Real Estate" },
  { id: "investments",    label: "Investments" },
  { id: "team",           label: "Team" },
  { id: "about",          label: "About Straco" },
  { id: "news",           label: "News & Press" },
];

Object.assign(window, { StracoHeader, StracoNavItem, NAV_ITEMS });
