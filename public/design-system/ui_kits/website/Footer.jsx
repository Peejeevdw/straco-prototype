// Footer.jsx — Source: /Styleguide/General-components/Footer.jsx
// Dark variant by default; pass theme="light" for the off-white version.

function StracoFooter({
  theme = "dark",
  offices = [
    { line1: "Rijvisschestraat 122 B", line2: "9052 Ghent",         line3: "Belgium" },
    { line1: "Apollolaan 151",         line2: "1077 AR Amsterdam", line3: "The Netherlands" },
  ],
  onSubmit,
}) {
  const isDark = theme === "dark";
  const bg     = isDark ? "var(--c-bg-dark)" : "var(--c-bg-light)";
  const fg     = isDark ? "var(--c-off-white)" : "var(--c-black)";
  const muted  = isDark ? "var(--c-off-white-muted)" : "var(--c-black-muted)";
  const rule   = isDark ? "var(--c-off-white-faint)" : "var(--c-black-faint)";
  const ctaVariant = isDark ? "white" : "black";
  const logoSrc = isDark ? "../../assets/logo/straco-logo.svg" : "../../assets/logo/straco-logo-black.svg";

  const [form, setForm] = React.useState({ first: "", last: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <footer
      style={{
        background: bg,
        color: fg,
        padding: "74px 94px",
        display: "flex",
        flexDirection: "column",
        gap: 180,
        fontFamily: "var(--font-sans)",
      }}
    >
      <div style={{ display: "flex", gap: 361, alignItems: "flex-start" }}>
        <div style={{ flex: 1, maxWidth: 678, display: "flex", flexDirection: "column", gap: 64 }}>
          <div>
            <div style={{ fontSize: 16, lineHeight: 1.5, marginBottom: 17 }}>Contact us</div>
            <h2 style={{ fontSize: 56, lineHeight: 1, fontWeight: 400, margin: 0 }}>
              Let's discover<br/>how we can<br/>help you
            </h2>
          </div>
          <div style={{ display: "flex", gap: 120 }}>
            {offices.map((o, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 12, color: muted, fontSize: 16, lineHeight: 1.5 }}>
                <div>{o.line1}<br/>{o.line2}<br/>{o.line3}</div>
                <span style={{ width: 20, height: 20, display: "inline-block", color: muted }} aria-hidden>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); onSubmit && onSubmit(form); }}
          style={{ width: 499, padding: "104px 0", display: "flex", flexDirection: "column", gap: 40 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 46 }}>
            {[
              { name: "first",   label: "First name"   },
              { name: "last",    label: "Last name"    },
              { name: "email",   label: "E-mailadres"  },
              { name: "message", label: "Your message" },
            ].map((f) => (
              <FooterField
                key={f.name}
                label={f.label}
                value={form[f.name]}
                onChange={set(f.name)}
                fg={fg}
                muted={muted}
              />
            ))}
          </div>
          <div><StracoButton variant={ctaVariant}>Submit</StracoButton></div>
        </form>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 62 }}>
        <img src={logoSrc} alt="Straco" style={{ width: 182, height: 48 }}/>
        <div style={{ height: 1, flex: 1, background: rule }} />
        <a href="#" style={{ color: fg, textDecoration: "none", fontSize: 16, lineHeight: 1.5 }}>Privacy policy</a>
        <a href="#" style={{ color: fg, textDecoration: "none", fontSize: 16, lineHeight: 1.5, marginLeft: 33 }}>Cookie preferences</a>
      </div>
    </footer>
  );
}

function FooterField({ label, value, onChange, fg, muted }) {
  const [focus, setFocus] = React.useState(false);
  const filled = value && value.length > 0;
  const float = focus || filled;
  return (
    <label style={{ position: "relative", display: "block", borderBottom: `1px solid ${fg}`, paddingBottom: 6, paddingTop: 16 }}>
      <span style={{
        position: "absolute", left: 0, top: float ? -4 : 18,
        fontSize: float ? 12 : 16, color: muted, transition: "top .15s ease, font-size .15s ease",
        letterSpacing: float ? "1px" : "0",
      }}>{label}</span>
      <input
        value={value}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: "100%", border: "none", outline: "none", background: "transparent",
          color: fg, fontSize: 16, lineHeight: 1.5, fontFamily: "var(--font-sans)",
          padding: 0, margin: 0, height: 24,
        }}
      />
    </label>
  );
}

Object.assign(window, { StracoFooter });
