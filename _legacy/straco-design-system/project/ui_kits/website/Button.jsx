// Button.jsx — Source: Figma Make slide-swap concept (provided by Straco team).
// Three variants (white, black, outline). On hover: the right + glyph slides
// out to the right while a new + slides in from the left, and the label
// shifts 20px to the right — all clipped by the button bounds.

function StracoButton({ variant = "white", children = "Get in touch", onClick, style }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);

  const variants = {
    white:   { background: "var(--c-off-white)", color: "var(--c-black)",     border: "none" },
    black:   { background: "var(--c-black)",     color: "var(--c-off-white)", border: "none" },
    outline: { background: "var(--c-off-white)", color: "var(--c-black)",     border: "1px solid var(--c-black)" },
  };

  const base = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: 11,
    height: 40,
    padding: "8px 16px",
    borderRadius: 4,
    cursor: "pointer",
    overflow: "hidden",                     /* clip the sliding glyphs */
    fontFamily: "var(--font-sans)",
    fontSize: 16,
    lineHeight: 1.5,
    boxSizing: "border-box",
    transform: press ? "scale(0.955)" : "scale(1)",
    transition: "transform .15s cubic-bezier(0.4,0,0.2,1)",
    ...variants[variant],
    ...style,
  };

  // Easing from the concept: "expoOut-like" — [0.32, 0.72, 0, 1]
  const slide = "transform .5s cubic-bezier(0.32,0.72,0,1), opacity .15s ease-out";
  const slideDelay = hover ? ".075s" : "0s";

  const Plus = ({ pos }) => (
    <span
      style={{
        position: pos === "left" ? "absolute" : "relative",
        left: pos === "left" ? 16 : "auto",
        width: 9,
        height: 9,
        flex: "0 0 9px",
        color: "currentColor",
        display: "inline-block",
        transition: slide,
        transitionDelay: slideDelay,
        transform: pos === "left"
          ? (hover ? "translateX(0)"   : "translateX(-24px)")
          : (hover ? "translateX(24px)" : "translateX(0)"),
        opacity: pos === "left" ? (hover ? 1 : 0) : (hover ? 0 : 1),
        pointerEvents: "none",
      }}
      aria-hidden
    >
      {/* vertical stroke */}
      <span style={{ position: "absolute", left: 4, top: 0, width: 1, height: 9, background: "currentColor" }} />
      {/* horizontal stroke */}
      <span style={{ position: "absolute", left: 0, top: 4, width: 9, height: 1, background: "currentColor" }} />
    </span>
  );

  return (
    <button
      style={base}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      onClick={onClick}
    >
      <Plus pos="left" />
      <span
        style={{
          position: "relative",
          whiteSpace: "nowrap",
          transition: slide,
          transitionDelay: slideDelay,
          transform: hover ? "translateX(20px)" : "translateX(0)",
        }}
      >
        {children}
      </span>
      <Plus pos="right" />
    </button>
  );
}

Object.assign(window, { StracoButton });
