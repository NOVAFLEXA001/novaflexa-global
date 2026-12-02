import { ArrowUpRight, Activity, BarChart3, Globe2, Landmark, Waves, BrainCircuit, ShieldCheck, Menu, ChevronRight } from "lucide-react";

const markets = [
  { name: "EUR / USD", value: "1.0842", change: "+0.18%", up: true },
  { name: "GBP / USD", value: "1.2718", change: "+0.11%", up: true },
  { name: "USD / JPY", value: "149.62", change: "-0.24%", up: false },
  { name: "GOLD", value: "2,163.40", change: "+0.42%", up: true },
  { name: "BITCOIN", value: "67,420", change: "+1.26%", up: true },
  { name: "S&P 500", value: "5,218.30", change: "+0.31%", up: true },
];

const departments = [
  { id: "NG-01", title: "Institutional Investment Tracker", text: "Explore disclosed holdings, portfolio changes and institutional ownership trends.", icon: Landmark, tag: "FILINGS & HOLDINGS" },
  { id: "NG-02", title: "Forex Positioning Intelligence", text: "Understand futures positioning, COT reports and currency sentiment shifts.", icon: BarChart3, tag: "COT & POSITIONING" },
  { id: "NG-03", title: "Order Flow & Liquidity", text: "Study market depth, traded volume and liquidity conditions from connected venues.", icon: Waves, tag: "MARKET MICROSTRUCTURE" },
  { id: "NG-04", title: "Central Bank & Macro", text: "Follow monetary policy, economic releases and global macro indicators.", icon: Globe2, tag: "MACROECONOMICS" },
  { id: "NG-05", title: "Global Markets Intelligence", text: "Monitor equities, indices, commodities and digital asset markets.", icon: Activity, tag: "MULTI-ASSET RESEARCH" },
  { id: "NG-06", title: "Institutional News Intelligence", text: "Track market-moving announcements, regulatory filings and financial developments.", icon: ShieldCheck, tag: "NEWS & DISCLOSURES" },
];

export default function Home() {
  return (
    <main>
      <div className="topline"><span className="pulse" /> PLATFORM PREVIEW <span className="topline-sep">/</span> DATA CONNECTORS NOT YET CONFIGURED</div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">N</span><span>NOVAFLEXA <b>GLOBAL</b><small>INSTITUTIONAL INTELLIGENCE</small></span></a>
        <nav><a href="#intelligence">Intelligence</a><a href="#markets">Markets</a><a href="#research">Research</a><a href="#membership">Membership</a></nav>
        <div className="nav-actions"><a className="login" href="#membership">Log in</a><a className="button button-small" href="#membership">Get access <ArrowUpRight size={15}/></a></div>
        <button className="mobile-menu" aria-label="Menu"><Menu /></button>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span /> GLOBAL FINANCIAL INTELLIGENCE</div>
          <h1>See the markets<br/>beneath the <em>surface.</em></h1>
          <p className="hero-lede">Institutional Intelligence &amp; Smart Money Analytics. Bring market positioning, capital flows, macro developments and multi-asset research into one command centre.</p>
          <div className="hero-actions"><a className="button" href="#intelligence">Explore intelligence <ArrowUpRight size={17}/></a><a className="text-link" href="#markets">View market coverage <ChevronRight size={16}/></a></div>
          <div className="hero-proof"><span><i/> MULTI-ASSET COVERAGE</span><span><i/> RESEARCH-LED INSIGHTS</span><span><i/> DATA-TRANSPARENT</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="visual-card">
            <div className="card-head"><span>GLOBAL INTELLIGENCE INDEX</span><span className="live-label">● PREVIEW</span></div>
            <div className="index-value">01<span> / 06</span></div>
            <div className="index-caption">Connected intelligence departments</div>
            <div className="mini-chart"><div className="chart-grid"/><svg viewBox="0 0 420 120" preserveAspectRatio="none" aria-label="Decorative market trend illustration"><path d="M0 91 C25 80 34 88 55 67 S92 77 115 57 S145 65 168 48 S199 62 220 39 S250 51 275 31 S306 43 328 23 S360 42 382 15 S405 20 420 8" fill="none" stroke="#d6b66a" strokeWidth="2.5"/><path d="M0 91 C25 80 34 88 55 67 S92 77 115 57 S145 65 168 48 S199 62 220 39 S250 51 275 31 S306 43 328 23 S360 42 382 15 S405 20 420 8 L420 120 L0 120Z" fill="url(#fill)" opacity=".22"/><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#d6b66a"/><stop offset="1" stopColor="#d6b66a" stopOpacity="0"/></linearGradient></defs></svg></div>
            <div className="visual-stats"><div><small>RESEARCH ENGINES</small><b>06</b></div><div><small>ASSET CLASSES</small><b>05+</b></div><div><small>ACCESS MODEL</small><b>HYBRID</b></div></div>
          </div>
          <div className="floating-note"><span className="note-icon"><BrainCircuit size={18}/></span><div><b>AI MARKET ANALYST</b><small>Research interpretation layer</small></div><span className="note-dot"/></div>
        </div>
      </section>

      <section className="market-strip" id="markets"><div className="wrap"><div className="section-kicker">MARKET SNAPSHOT <span>ILLUSTRATIVE VALUES — NOT LIVE QUOTES</span></div><div className="market-grid">{markets.map((m) => <div className="market" key={m.name}><small>{m.name}</small><b>{m.value}</b><span className={m.up ? "up" : "down"}>{m.change}</span></div>)}</div></div></section>

      <section className="section wrap" id="intelligence">
        <div className="section-heading"><div><div className="eyebrow"><span/> THE INTELLIGENCE NETWORK</div><h2>Six engines. <em>One perspective.</em></h2></div><p>A connected research framework designed to help users interpret institutional disclosures, market structure and global financial developments.</p></div>
        <div className="department-grid">{departments.map((d) => { const Icon = d.icon; return <article className="department" key={d.id}><div className="dept-top"><span>{d.id}</span><Icon size={21}/></div><div className="dept-tag">{d.tag}</div><h3>{d.title}</h3><p>{d.text}</p><a href="#membership">Explore department <ArrowUpRight size={15}/></a></article>; })}</div>
      </section>

      <section className="ai-section" id="research"><div className="wrap ai-inner"><div className="ai-symbol"><BrainCircuit size={34}/><span>AI CORE</span></div><div className="ai-copy"><div className="eyebrow"><span/> INTELLIGENCE, NOT NOISE</div><h2>Introducing <em>NOVAFLEXA AI CORE.</em></h2><p>An analytical layer designed to summarise verified data, compare positioning trends and explain the macro context behind market movements. Insights will clearly identify source, timestamp and data status.</p><div className="ai-points"><span>Source-aware analysis</span><span>Historical comparisons</span><span>Transparent confidence</span></div></div><a className="button button-outline" href="#membership">Discover the platform <ArrowUpRight size={16}/></a></div></section>

      <section className="section membership wrap" id="membership"><div className="section-heading"><div><div className="eyebrow"><span/> ACCESS BUILT TO SCALE</div><h2>Intelligence for every <em>ambition.</em></h2></div><p>Start with essential market context, then unlock deeper research as your needs grow.</p></div><div className="plans"><article><div className="plan-label">01 / OPEN ACCESS</div><h3>Free</h3><p>Essential market context and selected public research.</p><ul><li>Market overview</li><li>Selected market commentary</li><li>Economic calendar</li></ul><a href="#">Explore free access <ArrowUpRight size={15}/></a></article><article className="featured-plan"><div className="plan-label">02 / ADVANCED RESEARCH</div><div className="popular">COMING SOON</div><h3>Professional</h3><p>Deeper positioning, research tools and expanded intelligence.</p><ul><li>Advanced positioning reports</li><li>Expanded market research</li><li>AI-assisted analysis</li></ul><a href="#">View professional access <ArrowUpRight size={15}/></a></article><article><div className="plan-label">03 / PRIVATE ACCESS</div><h3>Institutional</h3><p>Dedicated research capabilities for teams and organisations.</p><ul><li>Private research workspace</li><li>Team access controls</li><li>Institutional reporting</li></ul><a href="#">Enquire about access <ArrowUpRight size={15}/></a></article></div></section>

      <footer><div className="wrap footer-main"><a className="brand" href="#"><span className="brand-mark">N</span><span>NOVAFLEXA <b>GLOBAL</b><small>INSTITUTIONAL INTELLIGENCE</small></span></a><p>Think Beyond Limit, Build Beyond Boundaries.</p><span className="footer-note">Independent financial research technology.</span></div><div className="wrap footer-bottom"><span>© 2026 NOVAFLEXA GLOBAL. All rights reserved.</span><span>Market data integrations pending · Not investment advice</span></div></footer>
    </main>
  );
}
