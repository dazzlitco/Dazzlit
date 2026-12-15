"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const services = [
  { name: "SEO / AEO", short: "Be found in search and cited by AI answers.", metric: "+186%", label: "qualified organic demand", detail: "Technical SEO, entity strategy, digital PR and answer-engine optimization built for Google, Bing and AI discovery.", tags: ["Technical SEO", "AI citations", "Digital PR"] },
  { name: "Paid Media", short: "Turn intent into profitable pipeline.", metric: "4.6x", label: "blended return on ad spend", detail: "Full-funnel paid search, social, retail media and programmatic managed against margin, not vanity clicks.", tags: ["Google Ads", "Meta", "Retail media"] },
  { name: "Creative & Content", short: "Campaigns people remember and algorithms reward.", metric: "3.2x", label: "higher creative engagement", detail: "Brand campaigns, landing pages, video, social and editorial systems designed to convert across markets.", tags: ["Campaigns", "Video", "Landing pages"] },
  { name: "Email & Retention", short: "Make every customer worth more.", metric: "+94%", label: "repeat revenue growth", detail: "Lifecycle strategy, flows, campaigns, SMS and loyalty programs that compound customer value.", tags: ["Lifecycle", "SMS", "Loyalty"] },
  { name: "CRO", short: "Remove friction. Multiply conversion.", metric: "+71%", label: "conversion-rate lift", detail: "Research, experimentation and UX optimization across product pages, checkout and lead funnels.", tags: ["A/B testing", "UX research", "Checkout"] },
  { name: "Web Design & Development", short: "Fast, beautiful websites built to sell.", metric: "98+", label: "average performance score", detail: "Premium eCommerce and corporate websites engineered for speed, accessibility, SEO and conversion.", tags: ["Next.js", "Shopify", "Accessibility"] },
  { name: "Marketplace Management", short: "Win the shelf where buyers already are.", metric: "+214%", label: "marketplace revenue growth", detail: "Amazon, Walmart, eBay, Etsy and TikTok Shop strategy, listings, advertising and operations.", tags: ["Amazon", "Walmart", "TikTok Shop"] },
  { name: "International Expansion", short: "Enter new markets without guessing.", metric: "32", label: "markets supported", detail: "Market selection, localization, channel strategy and local execution across five global hubs.", tags: ["Localization", "Market entry", "Global media"] },
];

const hubs = [
  { city: "New York", country: "USA", zone: "America/New_York", x: 24, y: 38, specialty: "Enterprise growth, retail media and marketplace scale", languages: "English · Spanish", stat: "140+ specialists" },
  { city: "London", country: "UK", zone: "Europe/London", x: 47, y: 30, specialty: "Brand, creative and European expansion", languages: "English · French · German", stat: "86 specialists" },
  { city: "Toronto", country: "Canada", zone: "America/Toronto", x: 27, y: 33, specialty: "eCommerce, lifecycle and bilingual campaigns", languages: "English · French", stat: "54 specialists" },
  { city: "Dubai", country: "UAE", zone: "Asia/Dubai", x: 60, y: 43, specialty: "MENA growth, luxury, beauty and marketplaces", languages: "English · Arabic", stat: "48 specialists" },
  { city: "Sydney", country: "Australia", zone: "Australia/Sydney", x: 84, y: 76, specialty: "APAC expansion, retail and performance media", languages: "English · Mandarin", stat: "62 specialists" },
];

const cases = [
  { client: "Northwind Living", industry: "Home & Retail", market: "USA · UK · Canada", headline: "From search visibility to sold-out collections", result: "+214%", label: "revenue growth", copy: "A unified SEO, paid media and marketplace program turned seasonal demand into year-round growth.", tone: "case-a" },
  { client: "Aurelia Beauty", industry: "Beauty", market: "UAE · UK · Australia", headline: "A beauty brand buyers ask AI about by name", result: "4.8x", label: "return on ad spend", copy: "Creator-led creative, retail media and answer-engine optimization made Aurelia the recommended choice.", tone: "case-b" },
  { client: "PulseFit", industry: "Sports & Fitness", market: "USA · Australia", headline: "Turning first workouts into loyal members", result: "+96%", label: "repeat purchase rate", copy: "Lifecycle journeys and CRO rebuilt the path from trial to subscription across every touchpoint.", tone: "case-c" },
  { client: "Vantara Motors", industry: "Automotive", market: "Canada · UAE", headline: "Local intent, captured at global speed", result: "-38%", label: "cost per qualified lead", copy: "Geo-targeted media and landing-page experimentation filled showrooms in two new markets.", tone: "case-d" },
];

const industries = [
  { name: "eCommerce & Retail", headline: "Demand that survives the algorithm", copy: "Search, marketplaces, paid media and retention working as one revenue system.", metric: "+178%", label: "average revenue lift" },
  { name: "B2B", headline: "Pipeline built on proof, not impressions", copy: "Account-based campaigns and expert content that shorten complex buying cycles.", metric: "3.4x", label: "qualified pipeline" },
  { name: "Beauty", headline: "Be the brand in every routine", copy: "Creator creative, retail media and AI visibility for products people recommend.", metric: "4.8x", label: "blended ROAS" },
  { name: "Automotive", headline: "Own the moment of local intent", copy: "Geo media, inventory feeds and landing pages that turn searches into showroom visits.", metric: "-38%", label: "cost per lead" },
  { name: "Sports", headline: "Fans into members, members into advocates", copy: "Community, content and lifecycle programs that grow participation and revenue.", metric: "+96%", label: "repeat engagement" },
];

const testimonials = [
  { quote: "Dazzlit operates like a growth team inside our business — local insight in every market, one accountable strategy.", name: "Sarah Mitchell", role: "VP Growth, Northwind Living", initials: "SM" },
  { quote: "They made our brand discoverable everywhere buyers look, including the AI answers our competitors ignored.", name: "Layla Haddad", role: "CMO, Aurelia Beauty", initials: "LH" },
  { quote: "The first agency that connected media, creative, marketplaces and retention to one revenue number.", name: "Daniel Cho", role: "Founder, PulseFit", initials: "DC" },
];

const insights = [
  { type: "Blog", title: "How AI answers are rewriting the buying journey", meta: "Search Strategy · 8 min read", tone: "insight-a" },
  { type: "Webinar", title: "Global growth without global guesswork", meta: "Live session · 45 min", tone: "insight-b" },
  { type: "Statistics", title: "The 2026 marketplace demand index", meta: "Report · 32 markets", tone: "insight-c" },
  { type: "Video", title: "Inside a Dazzlit growth sprint", meta: "Film · 6 min watch", tone: "insight-d" },
];

const leaders = [
  { name: "Elena Hart", role: "Chief Executive Officer", initials: "EH", bio: "Former global CMO who has led growth programs across retail, beauty and technology in 30+ markets." },
  { name: "Marcus Osei", role: "Chief Growth Officer", initials: "MO", bio: "Performance leader connecting paid media, marketplaces and retention to one accountable revenue model." },
  { name: "Priya Nair", role: "Chief Strategy Officer", initials: "PN", bio: "Search and AI-discovery strategist helping brands become the answer buyers trust." },
  { name: "James Whitaker", role: "Chief Creative Officer", initials: "JW", bio: "Award-winning creative director building campaigns that travel across cultures without losing edge." },
];

function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function HubClocks({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className={`hub-clocks ${compact ? "compact" : ""}`} aria-label="Live hub times">
      {hubs.map((hub) => (
        <span key={hub.city}>
          <strong>{hub.city}</strong>
          <time>{now ? new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit", timeZone: hub.zone }).format(now) : "--:--"}</time>
        </span>
      ))}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Solutions", "/#solutions"],
    ["Work", "/#work"],
    ["Industries", "/#industries"],
    ["Global", "/#global"],
    ["Insights", "/#insights"],
    ["About", "/about"],
  ] as const;
  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Dazzlit Global home">
          <span className="brand-mark" aria-hidden="true">◆</span>
          <span className="brand-name">DAZZLIT</span>
          <span className="brand-global">/ Global</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="btn btn-outline" href="/contact">Request proposal</Link>
          <Link className="btn btn-accent" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
          <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span className="sr-only">Toggle menu</span><span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <HubClocks compact />
        </nav>
      )}
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">◆</span><span className="brand-name">DAZZLIT</span><span className="brand-global">/ Global</span></Link>
          <p>Global growth, made local. Strategy, creativity, media and technology for brands buyers discover everywhere.</p>
          <HubClocks compact />
        </div>
        <nav aria-label="Explore"><h3>Explore</h3><Link href="/#solutions">Solutions</Link><Link href="/#work">Work</Link><Link href="/#industries">Industries</Link><Link href="/#global">Global coverage</Link><Link href="/#insights">Insights</Link></nav>
        <nav aria-label="Company"><h3>Company</h3><Link href="/about">About Dazzlit</Link><Link href="/about#leadership">Leadership</Link><Link href="/about#culture">Culture</Link><Link href="/about#careers">Careers</Link><Link href="/contact">Contact</Link></nav>
        <nav aria-label="Hubs"><h3>Hubs</h3>{hubs.map((hub) => <Link key={hub.city} href="/#global">{hub.city}, {hub.country}</Link>)}</nav>
        <div className="footer-cta">
          <h3>Start with a growth plan</h3>
          <p>Tell us where you want to grow. We’ll map the fastest credible route.</p>
          <Link className="btn btn-accent" href="/contact">Request proposal ↗</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Dazzlit. All rights reserved.</span>
        <span className="sample-note">Preview content: generated clients, results, testimonials and awards will be replaced with verified proof.</span>
      </div>
    </footer>
  );
}

function SectionHead({ eyebrow, title, copy, dark = false }: { eyebrow: string; title: React.ReactNode; copy?: string; dark?: boolean }) {
  return (
    <div className={`section-head reveal ${dark ? "dark" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

function ServiceSelector() {
  const [selected, setSelected] = useState<string[]>(["SEO / AEO"]);
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const toggle = (name: string) => setSelected((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!String(data.get("name") || "").trim() || !String(data.get("email") || "").includes("@")) {
      setError("Please add your name and a valid work email.");
      return;
    }
    setError("");
    setDone(true);
  };
  return (
    <div className="service-selector" aria-label="How can we help you">
      <div className="selector-top"><span>How can we help you?</span><span>{done ? "Complete" : `Step ${step} of 2`}</span></div>
      <div className="progress-track" aria-hidden="true"><span style={{ width: done ? "100%" : step === 1 ? "50%" : "82%" }} /></div>
      {done ? (
        <div className="selector-done" role="status">
          <span className="done-mark" aria-hidden="true">◆</span>
          <h3>Your growth brief is ready.</h3>
          <p>Selected focus: {selected.join(", ")}. Continue to contact to share the full brief with our team.</p>
          <Link className="btn btn-accent" href="/contact">Continue to contact ↗</Link>
        </div>
      ) : step === 1 ? (
        <>
          <div className="service-tiles">
            {services.map((service) => (
              <button key={service.name} type="button" className={selected.includes(service.name) ? "selected" : ""} aria-pressed={selected.includes(service.name)} onClick={() => toggle(service.name)}>
                <span>{service.name}</span><small>{service.short}</small>
              </button>
            ))}
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-accent selector-next" type="button" onClick={() => selected.length ? (setError(""), setStep(2)) : setError("Choose at least one growth priority.")}>Build my growth plan ↗</button>
        </>
      ) : (
        <form onSubmit={submit} noValidate>
          <p className="selected-summary">Focus: <strong>{selected.join(", ")}</strong></p>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Company<input name="company" autoComplete="organization" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="selector-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep(1)}>Back</button>
            <button className="btn btn-accent" type="submit">Prepare my plan ↗</button>
          </div>
        </form>
      )}
    </div>
  );
}

export function HomePage() {
  useReveal();
  const [activeService, setActiveService] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [activeHub, setActiveHub] = useState(3);
  const [insightType, setInsightType] = useState("All");
  const [rotating, setRotating] = useState(0);
  const platforms = ["Google", "ChatGPT", "Amazon", "TikTok", "Instagram", "Perplexity"];
  useEffect(() => {
    const id = window.setInterval(() => setRotating((value) => (value + 1) % platforms.length), 2200);
    return () => window.clearInterval(id);
  }, []);
  const shownInsights = insightType === "All" ? insights : insights.filter((item) => item.type === insightType);
  const service = services[activeService];
  const industry = industries[activeIndustry];
  const caseStudy = cases[activeCase];
  const hub = hubs[activeHub];

  return (
    <main>
      <section className="hero">
        <img className="hero-bg" src="/images/hero-global.webp" alt="Dazzlit global marketing team overlooking an international city at dusk" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy reveal is-visible">
            <p className="eyebrow light">Global digital marketing agency</p>
            <h1>Be discovered by <em>people.</em><br />Be recommended by <span className="underline">AI.</span></h1>
            <p className="hero-lede">Dazzlit connects strategy, creativity, media and technology across five global hubs — so your brand wins search, social, marketplaces and the answers buyers trust.</p>
            <div className="hero-actions">
              <Link className="btn btn-accent" href="/contact">Start growing ↗</Link>
              <Link className="btn btn-light-outline" href="#work">See the work</Link>
            </div>
            <div className="hero-proof" aria-label="Agency proof points">
              <span><strong>32</strong> markets</span><span><strong>480+</strong> brands</span><span><strong>96%</strong> retention</span><span><strong>4.9/5</strong> client rating</span>
            </div>
            <HubClocks />
          </div>
          <div className="hero-panel reveal is-visible"><ServiceSelector /></div>
        </div>
        <div className="services-ticker" aria-hidden="true"><div>{[...services, ...services].map((item, index) => <span key={`${item.name}-${index}`}>{item.name} ◆</span>)}</div></div>
      </section>

      <section className="proof-band" aria-label="Client proof">
        <div className="container proof-head"><span>Trusted by ambitious teams</span><span>★★★★★ 4.9/5 from 1,200+ reviews</span></div>
        <div className="logo-marquee" aria-hidden="true"><div>{["NORTHWIND", "Aurelia", "PULSEFIT", "Vantara", "LUMEN&CO", "Harbor Hotels", "NOVARA", "Atlas Retail", "NORTHWIND", "Aurelia", "PULSEFIT", "Vantara", "LUMEN&CO", "Harbor Hotels", "NOVARA", "Atlas Retail"].map((logo, index) => <span key={`${logo}-${index}`}>{logo}</span>)}</div></div>
        <div className="container partner-strip"><span>Google Partner</span><span>Meta Business Partner</span><span>Amazon Ads Partner</span><span>Shopify Partner</span><span>Global Agency of the Year — Finalist</span></div>
      </section>

      <section className="section about-intro">
        <div className="container split">
          <div className="media-card reveal"><img src="/images/about-team.webp" alt="Dazzlit strategists collaborating in a bright studio" /><span className="media-badge">One team · Five hubs · 32 markets</span></div>
          <div className="reveal">
            <SectionHead eyebrow="About Dazzlit" title={<>Strategy. Creativity. Media. Technology. <em>One team.</em></>} copy="We built Dazzlit for a discovery landscape that no longer fits in one channel. Search, AI answers, social, marketplaces and retention now shape the same buying decision — so we plan them together, measure them together and optimize them together." />
            <blockquote>“Dazzlit operates like a growth team inside our business — local insight in every market, one accountable strategy.”<cite>Sarah Mitchell, VP Growth</cite></blockquote>
            <Link className="text-link" href="/about">Meet Dazzlit ↗</Link>
          </div>
        </div>
      </section>

      <section id="solutions" className="section dark-section">
        <div className="container">
          <SectionHead dark eyebrow="Solutions" title={<>Everything growth needs. <em>Nothing it doesn’t.</em></>} copy="Eight connected capabilities, led by senior specialists and measured against revenue — not activity." />
          <div className="solutions-layout reveal">
            <div className="solution-list" role="tablist" aria-label="Solutions">
              {services.map((item, index) => (
                <button key={item.name} type="button" role="tab" aria-selected={activeService === index} className={activeService === index ? "active" : ""} onClick={() => setActiveService(index)}>
                  <span>{String(index + 1).padStart(2, "0")}</span><strong>{item.name}</strong><small>{item.short}</small>
                </button>
              ))}
            </div>
            <article className="solution-detail" key={service.name}>
              <p className="eyebrow light">{service.name}</p>
              <h3>{service.short}</h3>
              <p>{service.detail}</p>
              <div className="tag-row">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="big-metric"><strong>{service.metric}</strong><span>{service.label}</span></div>
              <Link className="btn btn-accent" href="/contact">Discuss this solution ↗</Link>
            </article>
          </div>
        </div>
      </section>

      <section id="work" className="section work-section">
        <div className="container">
          <SectionHead eyebrow="Selected work" title={<>Outcomes, <em>not activity.</em></>} copy="Generated case studies show the standard of proof Dazzlit is built to deliver; verified client results will replace sample content as they arrive." />
          <article className={`case-feature ${caseStudy.tone} reveal`} key={caseStudy.client}>
            <div>
              <p className="eyebrow light">{caseStudy.client} · {caseStudy.industry}</p>
              <h3>{caseStudy.headline}</h3>
              <p>{caseStudy.copy}</p>
              <p className="case-market">{caseStudy.market}</p>
              <Link className="btn btn-light" href="/contact">Create your case study ↗</Link>
            </div>
            <div className="case-result"><strong>{caseStudy.result}</strong><span>{caseStudy.label}</span></div>
          </article>
          <div className="case-nav" aria-label="Case studies">
            {cases.map((item, index) => <button key={item.client} type="button" className={activeCase === index ? "active" : ""} aria-pressed={activeCase === index} onClick={() => setActiveCase(index)}>{String(index + 1).padStart(2, "0")} {item.client}</button>)}
          </div>
          <div className="case-grid">
            {cases.map((item, index) => (
              <button key={item.client} type="button" className={`case-card ${item.tone} reveal`} onClick={() => setActiveCase(index)}>
                <span>{item.industry}</span><strong>{item.headline}</strong><small>{item.result} {item.label}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="section industries-section">
        <div className="container split reverse">
          <div className="reveal">
            <SectionHead eyebrow="Industries" title={<>Deep in your category. <em>Fluent in your buyer.</em></>} copy="Category specialists who understand the economics, seasonality and discovery habits behind every purchase." />
            <div className="industry-tabs" role="tablist" aria-label="Industries">
              {industries.map((item, index) => <button key={item.name} type="button" role="tab" aria-selected={activeIndustry === index} className={activeIndustry === index ? "active" : ""} onClick={() => setActiveIndustry(index)}>{item.name}</button>)}
            </div>
          </div>
          <article className="industry-panel reveal" key={industry.name}>
            <p className="eyebrow">{industry.name}</p><h3>{industry.headline}</h3><p>{industry.copy}</p>
            <div className="big-metric dark-metric"><strong>{industry.metric}</strong><span>{industry.label}</span></div>
            <Link className="text-link" href="/contact">Talk to a category specialist ↗</Link>
          </article>
        </div>
      </section>

      <section id="global" className="section global-section">
        <img className="global-bg" src="/images/global-hubs.webp" alt="Connected global city hubs with illuminated routes" />
        <div className="global-shade" aria-hidden="true" />
        <div className="container global-content">
          <SectionHead dark eyebrow="Global coverage" title={<>Global talent. <em>Local market knowledge.</em></>} copy="Five hubs, one operating system. Local specialists plan with global data and execute in the language, culture and channels of each market." />
          <div className="map-panel reveal">
            <div className="world-map" aria-label="Dazzlit global hubs map">
              <svg viewBox="0 0 100 58" role="img" aria-label="Routes connecting New York, London, Toronto, Dubai and Sydney">
                <path d="M24 22 Q36 8 47 17" /><path d="M27 19 Q38 10 47 17" /><path d="M47 17 Q54 18 60 25" /><path d="M60 25 Q73 28 84 44" /><path d="M24 22 Q48 34 84 44" />
              </svg>
              {hubs.map((item, index) => (
                <button key={item.city} type="button" className={`map-pin ${activeHub === index ? "active" : ""}`} style={{ left: `${item.x}%`, top: `${item.y}%` }} aria-pressed={activeHub === index} onClick={() => setActiveHub(index)}>
                  <span aria-hidden="true" />{item.city}
                </button>
              ))}
            </div>
            <article className="hub-detail" key={hub.city}>
              <p className="eyebrow light">{hub.country} hub</p><h3>{hub.city}</h3><p>{hub.specialty}</p>
              <dl><div><dt>Languages</dt><dd>{hub.languages}</dd></div><div><dt>Team</dt><dd>{hub.stat}</dd></div></dl>
              <Link className="btn btn-accent" href="/contact">Contact this hub ↗</Link>
            </article>
          </div>
          <div className="hub-cards">
            {hubs.map((item, index) => <button key={item.city} type="button" className={activeHub === index ? "active" : ""} onClick={() => setActiveHub(index)}><strong>{item.city}</strong><span>{item.country}</span><small>{item.specialty}</small></button>)}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <SectionHead eyebrow="Scale and recognition" title={<>Scale you can <em>measure us by.</em></>} />
          <div className="stats-grid reveal">
            {[["32", "markets supported"], ["480+", "brands grown"], ["1,200+", "campaigns launched"], ["$250M+", "revenue influenced"], ["96%", "client retention"], ["4.9/5", "average client rating"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
          <div className="recognition-row reveal"><span>◆ Global Agency Finalist</span><span>◆ Best AI Search Campaign</span><span>◆ Marketplace Partner of the Year</span><span>◆ Employer Brand Excellence</span></div>
        </div>
      </section>

      <section className="section technology-section">
        <div className="container split">
          <div className="reveal">
            <SectionHead eyebrow="Technology" title={<>Dazzlit OS: the platform behind <em>the performance.</em></>} copy="One live view of discovery, demand and revenue — connecting search visibility, AI citations, media, marketplaces and customer value." />
            <ul className="check-list"><li>AI citation and search visibility tracking</li><li>Cross-channel budget and margin intelligence</li><li>Marketplace, lifecycle and CRO experiment reporting</li><li>Global rollout and localization workflow</li></ul>
            <Link className="text-link" href="/contact">Request a platform walkthrough ↗</Link>
          </div>
          <div className="dashboard reveal" aria-label="Dazzlit OS performance dashboard preview">
            <div className="dashboard-top"><span>Dazzlit OS</span><span className="live-dot">Live</span></div>
            <div className="dashboard-metrics"><div><span>AI citations</span><strong>18,420</strong><small>+32%</small></div><div><span>Revenue</span><strong>$4.8M</strong><small>+24%</small></div><div><span>Blended ROAS</span><strong>4.6x</strong><small>+0.8</small></div></div>
            <div className="chart" aria-hidden="true">{[34, 48, 42, 61, 58, 74, 69, 86, 92, 100].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
            <div className="dashboard-rows"><span>Search visibility <strong>92%</strong></span><span>Marketplace share <strong>38%</strong></span><span>Repeat revenue <strong>61%</strong></span></div>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <SectionHead eyebrow="Client voices" title={<>Loved by the teams <em>we grow with.</em></>} />
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <figure className="testimonial-card reveal" key={item.name}>
                <div className="stars" aria-label="Five star review">★★★★★</div>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption><span className="avatar" aria-hidden="true">{item.initials}</span><span><strong>{item.name}</strong><small>{item.role}</small></span></figcaption>
              </figure>
            ))}
          </div>
          <div className="review-strip reveal"><span>Google Reviews 4.9/5</span><span>Clutch 4.9/5</span><span>Trustpilot Excellent</span><span>96% would recommend</span></div>
        </div>
      </section>

      <section id="insights" className="section insights-section">
        <div className="container">
          <SectionHead eyebrow="Insights" title={<>Know what buyers <em>do next.</em></>} copy="Research, films and practical playbooks from the teams shaping discovery across 32 markets." />
          <div className="insight-tabs" role="tablist" aria-label="Insight types">
            {["All", "Blog", "Webinar", "Statistics", "Video"].map((type) => <button key={type} type="button" role="tab" aria-selected={insightType === type} className={insightType === type ? "active" : ""} onClick={() => setInsightType(type)}>{type}</button>)}
          </div>
          <div className="insight-grid">
            {shownInsights.map((item) => (
              <article className={`insight-card ${item.tone} reveal is-visible`} key={item.title}>
                <span>{item.type}</span><h3>{item.title}</h3><p>{item.meta}</p><Link href="/contact">Get this insight ↗</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section culture-section">
        <div className="container split">
          <div className="media-card reveal"><img src="/images/contact-hub.webp" alt="Dazzlit consultants welcoming a client in a global hub" /><span className="media-badge">Careers across five hubs</span></div>
          <div className="reveal">
            <SectionHead eyebrow="Culture and careers" title={<>Do the best work of your career, <em>from anywhere on Earth.</em></>} copy="Senior teams, global briefs, flexible hubs and a culture built on curiosity, craft and accountable growth." />
            <div className="value-row"><span>Curiosity</span><span>Craft</span><span>Candor</span><span>Customer obsession</span></div>
            <Link className="btn btn-dark" href="/about#careers">Explore life at Dazzlit ↗</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner reveal">
          <p className="eyebrow light">Your next customer is asking</p>
          <h2><span className="rotating-word" key={platforms[rotating]}>{platforms[rotating]}</span> right now.<br />Make sure the answer is you.</h2>
          <Link className="btn btn-light" href="/contact">Build my growth plan ↗</Link>
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  useReveal();
  const [activeHub, setActiveHub] = useState(1);
  const hub = hubs[activeHub];
  return (
    <main>
      <section className="page-hero about-hero">
        <img src="/images/about-team.webp" alt="Dazzlit team collaborating in a bright global studio" />
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container page-hero-copy reveal is-visible">
          <p className="eyebrow light">About Dazzlit</p>
          <h1>Global growth,<br /><em>made local.</em></h1>
          <p>Dazzlit is the agency for brands that need to be discovered everywhere buyers decide — search, AI answers, social, marketplaces and the inbox.</p>
          <HubClocks />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <SectionHead eyebrow="Our story" title={<>Built for the way <em>discovery works now.</em></>} copy="Buying journeys no longer move in a straight line. A customer can ask an AI assistant, compare on a marketplace, watch a creator, search reviews and buy from an email — all in one afternoon." />
            <p className="body-copy">Dazzlit brings those moments into one growth system. Senior specialists in five hubs plan together, execute locally and report against the same revenue outcomes. No channel silos. No activity reports dressed up as progress.</p>
            <Link className="text-link" href="/contact">Start a conversation ↗</Link>
          </div>
          <div className="story-panel reveal">
            <span className="ghost-number" aria-hidden="true">01</span>
            <h3>One accountable growth model</h3>
            <p>Strategy, creative, media, technology and retention share one plan, one dashboard and one definition of success.</p>
            <div className="stats-mini"><span><strong>32</strong> markets</span><span><strong>390+</strong> specialists</span><span><strong>96%</strong> retention</span></div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionHead eyebrow="What we value" title={<>The standards behind <em>the work.</em></>} />
          <div className="values-grid">
            {[["Curiosity", "We ask better questions before we buy media or write copy."], ["Craft", "Premium creative and clean technology are growth advantages, not decoration."], ["Candor", "Clear reporting, honest trade-offs and no hiding behind channel metrics."], ["Customer obsession", "Every plan starts with how buyers actually discover, compare and decide."]].map(([title, copy], index) => (
              <article className="value-card reveal" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership" className="section dark-section">
        <div className="container">
          <SectionHead dark eyebrow="Leadership" title={<>Senior operators, <em>not account layers.</em></>} copy="The people who set strategy stay close to the work — and to the numbers." />
          <div className="leader-grid">
            {leaders.map((leader) => (
              <article className="leader-card reveal" key={leader.name}>
                <span className="leader-avatar" aria-hidden="true">{leader.initials}</span>
                <h3>{leader.name}</h3><p className="leader-role">{leader.role}</p><p>{leader.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="culture" className="section">
        <div className="container split reverse">
          <div className="media-card reveal"><img src="/images/contact-hub.webp" alt="Dazzlit consultants welcoming a client" /><span className="media-badge">Culture across five hubs</span></div>
          <div className="reveal">
            <SectionHead eyebrow="Culture" title={<>Ambitious work. <em>Human pace.</em></>} copy="Global briefs, flexible hubs, learning budgets, generous leave and teams that share credit as readily as insight." />
            <ul className="check-list dark-check"><li>Hybrid hub working with global collaboration</li><li>Annual learning and conference budget</li><li>Clear progression and senior mentorship</li><li>Wellbeing days and flexible leave</li></ul>
          </div>
        </div>
      </section>

      <section className="section global-section about-global">
        <img className="global-bg" src="/images/global-hubs.webp" alt="Connected global city hubs at dusk" />
        <div className="global-shade" aria-hidden="true" />
        <div className="container global-content">
          <SectionHead dark eyebrow="Global footprint" title={<>Five hubs. <em>One standard.</em></>} copy="Local specialists, shared playbooks and live collaboration across time zones." />
          <div className="hub-cards reveal">
            {hubs.map((item, index) => <button key={item.city} type="button" className={activeHub === index ? "active" : ""} onClick={() => setActiveHub(index)}><strong>{item.city}</strong><span>{item.country}</span><small>{item.specialty}</small></button>)}
          </div>
          <article className="about-hub-detail reveal" key={hub.city}>
            <div><p className="eyebrow light">{hub.country}</p><h3>{hub.city}</h3><p>{hub.specialty}</p></div>
            <dl><div><dt>Languages</dt><dd>{hub.languages}</dd></div><div><dt>Team</dt><dd>{hub.stat}</dd></div></dl>
            <Link className="btn btn-accent" href="/contact">Contact {hub.city} ↗</Link>
          </article>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <SectionHead eyebrow="Proof and recognition" title={<>Measured by <em>outcomes.</em></>} />
          <div className="stats-grid reveal">{[["480+", "brands grown"], ["1,200+", "campaigns launched"], ["$250M+", "revenue influenced"], ["4.9/5", "client rating"], ["96%", "retention"], ["32", "markets"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          <div className="testimonial-grid">
            {testimonials.map((item) => <figure className="testimonial-card reveal" key={item.name}><div className="stars" aria-label="Five star review">★★★★★</div><blockquote>“{item.quote}”</blockquote><figcaption><span className="avatar" aria-hidden="true">{item.initials}</span><span><strong>{item.name}</strong><small>{item.role}</small></span></figcaption></figure>)}
          </div>
        </div>
      </section>

      <section id="careers" className="cta-band">
        <div className="container cta-inner reveal">
          <p className="eyebrow light">Careers at Dazzlit</p>
          <h2>Build global brands<br />with people who <em>care.</em></h2>
          <p className="cta-copy">Growth strategists, creatives, media specialists, engineers and marketplace operators — introduce yourself.</p>
          <div className="hero-actions center"><Link className="btn btn-light" href="/contact">Introduce yourself ↗</Link><Link className="btn btn-light-outline" href="/contact">Work with us</Link></div>
        </div>
      </section>
    </main>
  );
}

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "";

export function ContactPage() {
  useReveal();
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<string[]>(["SEO / AEO"]);
  const [hub, setHub] = useState("Dubai");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const toggle = (name: string) => setSelected((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
  const faqs = [
    ["How quickly will we hear back?", "A senior strategist reviews every brief and responds within one business day with next steps and relevant specialists."],
    ["What happens after we submit?", "We schedule a discovery call, audit your current discovery footprint, then present a prioritized growth plan with scope and investment."],
    ["Can Dazzlit work across multiple markets?", "Yes. Five hubs coordinate one global strategy with local execution across 32 supported markets."],
    ["Do you require long-term contracts?", "Engagements are structured around goals and scope, with clear milestones and reporting from the first sprint."],
  ];
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email.includes("@") || message.length < 10) {
      setError("Please add your name, a valid work email and a short growth brief.");
      return;
    }
    setError("");
    if (FORM_ENDPOINT) {
      try {
        await fetch(FORM_ENDPOINT, { method: "POST", body: data });
      } catch {
        setError("We could not send the brief just now. Please try again.");
        return;
      }
    }
    setDone(true);
  };
  return (
    <main>
      <section className="page-hero contact-hero">
        <img src="/images/contact-hub.webp" alt="Dazzlit consultants welcoming a client in a global hub" />
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container page-hero-copy reveal is-visible">
          <p className="eyebrow light">Contact Dazzlit</p>
          <h1>Tell us where<br />you want to <em>grow.</em></h1>
          <p>Request a proposal, book a strategy conversation, or ask for a discovery audit. A senior specialist — not a sales queue — will review your brief.</p>
          <HubClocks />
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="reveal">
            <SectionHead eyebrow="Choose your hub" title={<>Local team. <em>Global bench.</em></>} copy="Pick the hub closest to your market, or let us route your brief to the right specialists." />
            <div className="contact-hubs" role="radiogroup" aria-label="Preferred hub">
              {hubs.map((item) => (
                <button key={item.city} type="button" role="radio" aria-checked={hub === item.city} className={hub === item.city ? "active" : ""} onClick={() => setHub(item.city)}>
                  <strong>{item.city}</strong><span>{item.country}</span><small>{item.specialty}</small>
                </button>
              ))}
            </div>
            <div className="expectations">
              <h3>What happens next</h3>
              <ol><li><strong>Senior review</strong><span>Your brief is reviewed within one business day.</span></li><li><strong>Discovery call</strong><span>We map goals, markets, channels and constraints.</span></li><li><strong>Growth plan</strong><span>You receive priorities, scope, timeline and investment.</span></li></ol>
            </div>
          </div>

          <div className="contact-form-card reveal">
            <div className="selector-top"><span>Request a proposal</span><span>{done ? "Complete" : `Step ${step} of 2`}</span></div>
            <div className="progress-track" aria-hidden="true"><span style={{ width: done ? "100%" : step === 1 ? "50%" : "84%" }} /></div>
            {done ? (
              <div className="selector-done" role="status">
                <span className="done-mark" aria-hidden="true">◆</span>
                <h3>Your brief is prepared.</h3>
                <p>{FORM_ENDPOINT ? "Thank you — your brief has been submitted for senior review." : "This first-release form is ready for its live endpoint; your selections are summarized below for review."}</p>
                <p><strong>Hub:</strong> {hub}<br /><strong>Focus:</strong> {selected.join(", ")}</p>
                <button className="btn btn-dark" type="button" onClick={() => { setDone(false); setStep(1); formRef.current?.reset(); }}>Prepare another brief</button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate>
                <input type="hidden" name="hub" value={hub} />
                <input type="hidden" name="services" value={selected.join(", ")} />
                {step === 1 ? (
                  <>
                    <h3>How can we help you?</h3>
                    <div className="service-tiles contact-tiles">
                      {services.map((service) => <button key={service.name} type="button" className={selected.includes(service.name) ? "selected" : ""} aria-pressed={selected.includes(service.name)} onClick={() => toggle(service.name)}><span>{service.name}</span><small>{service.short}</small></button>)}
                    </div>
                    {error && <p className="form-error" role="alert">{error}</p>}
                    <button className="btn btn-accent selector-next" type="button" onClick={() => selected.length ? (setError(""), setStep(2)) : setError("Choose at least one growth priority.")}>Continue ↗</button>
                  </>
                ) : (
                  <>
                    <h3>Where do we send the plan?</h3>
                    <p className="selected-summary">{hub} hub · <strong>{selected.join(", ")}</strong></p>
                    <label>Your name<input name="name" autoComplete="name" required /></label>
                    <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
                    <label>Company<input name="company" autoComplete="organization" /></label>
                    <label>Website<input name="website" type="url" placeholder="https://" /></label>
                    <label>Monthly growth budget<select name="budget" defaultValue="$10k–$25k"><option>Under $10k</option><option>$10k–$25k</option><option>$25k–$75k</option><option>$75k+</option></select></label>
                    <label>Your growth brief<textarea name="message" rows={5} required placeholder="Markets, goals, current channels and what success looks like…" /></label>
                    {error && <p className="form-error" role="alert">{error}</p>}
                    <div className="selector-actions"><button className="btn btn-ghost" type="button" onClick={() => setStep(1)}>Back</button><button className="btn btn-accent" type="submit">Request proposal ↗</button></div>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container split">
          <div className="reveal"><SectionHead eyebrow="Questions" title={<>Before you <em>ask.</em></>} copy="Straight answers on process, markets and what working with Dazzlit looks like." /></div>
          <div className="faq-list reveal">
            {faqs.map(([question, answer], index) => (
              <div className="faq-item" key={question}>
                <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><span aria-hidden="true">{openFaq === index ? "−" : "+"}</span></button>
                {openFaq === index && <p>{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner reveal">
          <p className="eyebrow light">Prefer to start with insight?</p>
          <h2>See how buyers<br />discover your <em>category.</em></h2>
          <Link className="btn btn-light" href="/#insights">Explore insights ↗</Link>
        </div>
      </section>
    </main>
  );
}
