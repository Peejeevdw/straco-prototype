// App.jsx — Click-through demo of the Straco marketing site.
// Routes: home, private-equity, real-estate, investments. Header nav switches them.

const PAGE_CONTENT = {
  "home": {
    hero: {
      pillKind: "private-equity",
      pillLabel: "long-term partner",
      title: "A privately owned family office. Investing across cycles.",
      lede: "Straco partners with ambitious founders, owners and management across European businesses. Our approach is entrepreneurial, hands-on and discreet — we focus on building over time.",
      columns: [
        { eyebrow: "Who we are",       body: "A privately owned investment firm operating from Ghent and Amsterdam. We deploy our own capital, on our own time horizons." },
        { eyebrow: "How we partner",   body: "Engaged, hands-on, and patient. We work alongside management teams to build durable enterprises across European markets." },
      ],
    },
    numbers: [
      { value: "30",      label: "years of experience", plus: false },
      { value: "2.000",   label: "Projects in development" },
      { value: "300.000", label: "m² in development" },
      { value: "12.000",  label: "m² delivered" },
    ],
    mission: {
      eyebrow: "Our mission",
      title:   "Straco is a privately owned family office with a long-term perspective.",
      body:    "We invest across private equity, real estate and selected investments. Our approach is entrepreneurial, hands-on and discreet, working closely with founders and partners. We focus on building and supporting businesses over time.",
      ctaLabel:"About Straco",
    },
  },
  "private-equity": {
    hero: {
      pillKind: "private-equity",
      pillLabel: "private equity",
      title: "Active partnerships for long-term growth",
      lede: "Straco's private equity team partners with ambitious founders and management to support sustainable value creation and long-term growth in European businesses. We combine strategic insight with operational engagement to accelerate development and deliver durable outcomes.",
      columns: [
        { eyebrow: "What we do",       body: "We acquire significant minority and majority positions in European businesses where engaged ownership can unlock the next decade of growth." },
        { eyebrow: "Investment focus", body: "We focus on profitable, founder-led businesses with €5–50m EBITDA and clear avenues for organic and platform expansion." },
      ],
    },
    numbers: [
      { value: "12",  label: "active partnerships", plus: false },
      { value: "€50m+",label: "EBITDA range", plus: false },
      { value: "30",  label: "years of experience", plus: false },
    ],
    mission: {
      eyebrow: "Our approach",
      title:   "Long horizons. Patient capital. Engaged ownership.",
      body:    "We do not raise funds or run to exit timelines. We invest from our own balance sheet, alongside the founders and operators who built the business.",
      ctaLabel:"Meet the team",
    },
  },
  "real-estate": {
    hero: {
      pillKind: "real-estate",
      pillLabel: "Real estate",
      title: "Buildings that hold their value across generations.",
      lede: "Our real estate team develops and operates assets across the Benelux and selected European markets. We invest where craftsmanship, location and tenant quality compound over the long term.",
      columns: [
        { eyebrow: "What we build", body: "Office, mixed-use and selective residential developments in core European cities, designed for durability and adaptability." },
        { eyebrow: "How we operate", body: "We hold for the long term and operate our own portfolio — relationship-led leasing, careful maintenance, no rushed exits." },
      ],
    },
    numbers: [
      { value: "300.000", label: "m² in development" },
      { value: "1.000",   label: "m² delivered" },
      { value: "12.000",  label: "m² in operations" },
    ],
    mission: {
      eyebrow: "Our portfolio",
      title:   "Built to last — owned for the long term.",
      body:    "From Ghent's tech corridor to central Amsterdam, our portfolio is concentrated in places where supply is scarce and tenant relationships compound.",
      ctaLabel:"Explore portfolio",
    },
  },
  "investments": {
    hero: {
      pillKind: "investments",
      pillLabel: "INVESTMENTS",
      title: "A selected book of investments — chosen, not sourced.",
      lede: "Beyond private equity and real estate, Straco maintains a discreet book of selected investments in funds, public equities and direct opportunities aligned with our long-term thesis.",
      columns: [
        { eyebrow: "What we hold",   body: "Long-only positions in a small number of operators, funds and private companies where we have conviction in management and time horizon." },
        { eyebrow: "How we decide",  body: "We invest where we understand the business, the people and the cycle. We are happy to wait, and unwilling to compromise on either." },
      ],
    },
    numbers: [
      { value: "20",   label: "active positions", plus: false },
      { value: "10yr+",label: "average hold", plus: false },
    ],
    mission: {
      eyebrow: "Our principles",
      title:   "Discretion is part of the strategy.",
      body:    "We don't publish our holdings, our co-investors or our returns. We will, however, share what we have learned with the operators and partners we work alongside.",
      ctaLabel:"Contact the team",
    },
  },
};

function App() {
  const [page, setPage] = React.useState("home");
  const content = PAGE_CONTENT[page] || PAGE_CONTENT.home;
  const footerRef = React.useRef(null);

  const goto = (id) => {
    if (id === "team" || id === "about" || id === "news") {
      // Surfaces not in the source — keep the user on home with a flag
      setPage("home");
      return;
    }
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToContact = () => {
    footerRef.current && footerRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div data-screen-label={`Straco · ${page}`}>
      <StracoHeader nav={NAV_ITEMS} current={page} onNavigate={goto} onContact={scrollToContact} />
      <StracoHero {...content.hero} />
      <div style={{ background: "var(--c-bg-dark)", padding: "0 94px 120px" }}>
        <div style={{ maxWidth: 1540, margin: "0 auto" }}>
          <StracoNumberBlock items={content.numbers} on="dark" />
        </div>
      </div>
      <StracoTextSection {...content.mission} />
      <div ref={footerRef}>
        <StracoFooter theme="dark" onSubmit={(d) => alert("Thanks — we'll be in touch.\n\n" + JSON.stringify(d, null, 2))} />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
