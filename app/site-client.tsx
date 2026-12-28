"use client";

import { FormEvent, useEffect, useState } from "react";
import { BracketsCurly, FacebookLogo, InstagramLogo, LightbulbFilament, LinkedinLogo } from "@phosphor-icons/react";
import { faqs } from "./faqs";
import { CookieSettingsLink, trackEvent } from "./analytics";

const serviceLinks: Record<string, [string, string]> = {
  "01": ["/custom-software-development", "Custom software details"],
  "02": ["/saas-development", "SaaS development details"],
  "03": ["/premium-website-development", "Website development details"],
  "04": ["/web-and-mobile-app-development", "See pricing and details"],
  "05": ["/game-development", "Game development details"],
  "06": ["/animated-content-development", "Animated content details"],
  "07": ["/staff-augmentation", "Staff augmentation details"],
};

const services = [
  ["01", "Custom Software Development", "Purpose built systems shaped around your operations, workflows, and growth plans.", "Internal platforms · Business tools · Integrations"],
  ["02", "SaaS Product Development", "Turn a product idea into a usable platform with a clear path for iteration.", "Product planning · MVPs · Subscription platforms"],
  ["03", "Premium Website Development", "Distinctive, responsive websites that explain your value and make the next step obvious.", "Corporate sites · Marketing sites · Web experiences"],
  ["04", "Web & Mobile Apps Development", "Connected experiences for customers, teams, and the work between them.", "Web apps · Mobile apps · Portals"],
  ["05", "Game Development", "Interactive games shaped around engaging mechanics, clear design, and the people who play them.", "Concepts · Prototypes · Production"],
  ["06", "Animated Content Development", "Animated content that explains products, tells stories, and brings ideas to life.", "Explainers · Brand motion · Digital content"],
  ["07", "Staff Augmentation", "Add software specialists to your team when you need extra capacity or expertise, with a clear role and delivery rhythm.", "Dedicated talent · Flexible capacity · Team integration"],
];

const technologyGroups = [
  {
    number: "01", title: "Web & interfaces", detail: "Premium websites and responsive product experiences",
    tools: [["React", "react"], ["Next.js", "nextdotjs"], ["TypeScript", "typescript"], ["Tailwind CSS", "tailwindcss"]],
  },
  {
    number: "02", title: "Backend & SaaS", detail: "Application logic, data, and dependable delivery",
    tools: [["Node.js", "nodedotjs"], ["Laravel", "laravel"], ["Python", "python"], ["Java", "java"], [".NET", "dotnet"], ["PostgreSQL", "postgresql"], ["Docker", "docker"]],
  },
  {
    number: "03", title: "Mobile applications", detail: "Cross-platform and native app foundations",
    tools: [["Flutter", "flutter"], ["React Native", "react"], ["Swift", "swift"], ["Kotlin", "kotlin"]],
  },
  {
    number: "04", title: "Games & animation", detail: "Interactive worlds, real-time visuals, and motion",
    tools: [["Unity", "unity"], ["Unreal Engine", "unrealengine"], ["Blender", "blender"], ["Rive", "rive"], ["Autodesk Maya", "autodeskmaya"], ["Autodesk 3ds Max", "threedsmax"], ["Adobe Creative Cloud", "creative-tools"]],
  },
];

const statement = "Good software starts with a clear understanding of what your business needs to do next.";

export default function SiteClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introStage, setIntroStage] = useState<"visible" | "exiting" | "done">("visible");
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [emailFallback, setEmailFallback] = useState("mailto:antennano@gmail.com");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    // Show the brand intro once per browser session, and skip it for reduced motion.
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("na-intro-seen") === "1";
      window.sessionStorage.setItem("na-intro-seen", "1");
    } catch {}
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduceMotion) {
      setIntroStage("done");
      return;
    }
    document.body.style.overflow = "hidden";
    const exitTimer = window.setTimeout(() => setIntroStage("exiting"), 1800);
    const doneTimer = window.setTimeout(() => {
      setIntroStage("done");
      document.body.style.overflow = previousOverflow;
    }, 2500);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = document.querySelector<HTMLElement>(".statement-section");
    const mark = section?.querySelector<HTMLElement>(".statement-mark");
    const words = Array.from(section?.querySelectorAll<HTMLElement>(".statement-word") ?? []);
    if (!section || !mark || !words.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = window.innerHeight * .82 + rect.height * .65;
      const progress = Math.max(0, Math.min(1, (window.innerHeight * .82 - rect.top) / travel));
      section.classList.add("is-scroll-animated");
      words.forEach((word, index) => {
        const reveal = Math.max(0, Math.min(1, (progress - index / words.length * .68) / .32));
        word.style.setProperty("--word-opacity", String(.58 + reveal * .42));
        word.style.setProperty("--word-shift", `${(1 - reveal) * 8}px`);
      });
      mark.style.setProperty("--mark-opacity", String(.35 + progress * .65));
      mark.style.setProperty("--mark-shift", `${36 - progress * 72}px`);
      mark.style.setProperty("--mark-turn", `${-8 + progress * 8}deg`);
      mark.style.setProperty("--mark-scale", String(.84 + progress * .16));
      mark.style.setProperty("--ring-turn", `${progress * 280}deg`);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    // Service pages link here with ?service=<slug>#discussion so the form arrives preselected.
    const slugs: Record<string, string> = { "custom-software": "Custom Software Development", saas: "SaaS Product Development", "staff-augmentation": "Staff Augmentation", website: "Premium Website Development", apps: "Web & Mobile Apps Development", game: "Game Development", animation: "Animated Content Development" };
    const label = slugs[new URLSearchParams(window.location.search).get("service") ?? ""];
    const select = document.querySelector<HTMLSelectElement>('select[name="service"]');
    if (label && select) select.value = label;
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFormState("sending");
    setFormError("");
    try {
      const fields = Object.fromEntries(new FormData(form).entries());
      const emailBody = [
        `Name: ${fields.name || ""}`, `Work email: ${fields.email || ""}`,
        `Company: ${fields.company || "Not provided"}`, `Location: ${fields.market || ""}`,
        `Service: ${fields.service || ""}`, `Preferred time: ${fields.availability || ""}`,
        "", "Project details:", String(fields.brief || ""),
      ].join("\n");
      setEmailFallback(`mailto:antennano@gmail.com?subject=${encodeURIComponent("New No Antenna strategic discussion request")}&body=${encodeURIComponent(emailBody)}`);
      if (fields.website) {
        form.reset();
        setFormState("success");
        return;
      }
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          company: fields.company,
          market: fields.market,
          service: fields.service,
          brief: fields.brief,
          availability: fields.availability,
          consent: fields.consent,
        }),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (!response.ok || result?.ok !== true) {
        throw new Error(result?.error || "The request could not be delivered. Please try again.");
      }
      form.reset();
      setFormState("success");
      trackEvent("generate_lead", { service: String(fields.service || "not_selected") });
    } catch (error) {
      setFormState("error");
      setFormError(error instanceof Error && error.message !== "Failed to fetch" ? error.message : "We could not connect to the form service. Please try again.");
    }
  }

  return (
    <>
      {introStage !== "done" && (
        <div className={"site-intro " + (introStage === "exiting" ? "is-exiting" : "")} role="status" aria-label="No Antenna introduction">
          <div className="intro-content">
            <p className="intro-overline caption-3">NO ANTENNA / DIGITAL PRODUCTS</p>
            <div className="intro-mark"><img src="/no-antenna-mark-white.webp" alt="" /></div>
            <p className="intro-message heading-6">Thinking clearly. Building well.</p>
            <div className="intro-sequence caption-3" aria-hidden="true"><span>UNDERSTAND</span><span>SHAPE</span><span>BUILD</span></div>
            <div className="intro-progress" aria-hidden="true"><span /></div>
          </div>
        </div>
      )}
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="No Antenna home" onClick={() => setMenuOpen(false)}><img src="/no-antenna-wordmark.webp" alt="No Antenna" /></a>
          <div className="desktop-links"><a href="#services">Services</a><a href="#product">Our product</a><a href="#approach">Approach</a><a href="#about">About</a><a href="/blog">Blog</a><a href="#faq">FAQ</a></div>
          <a className="nav-cta button-sm" href="#discussion">Book a discussion</a>
          <button className={"menu-toggle " + (menuOpen ? "is-open" : "")} type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        </nav>
      </header>
      <div className={"mobile-panel " + (menuOpen ? "is-open" : "")} id="mobile-menu" aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {[["Services", "#services"], ["Our product", "#product"], ["Approach", "#approach"], ["About", "#about"], ["Blog", "/blog"], ["FAQ", "#faq"], ["Book a discussion", "#discussion"]].map(([label, href], index) => (
            <a key={href} href={href} style={{ transitionDelay: menuOpen ? (index * 60) + "ms" : "0ms" }} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>{label}</a>
          ))}
        </nav>
      </div>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-inner container">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow caption-1"><span className="status-dot" /> DIGITAL PRODUCTS, BUILT WITH PURPOSE</p>
              <h1 className="heading-1">Software development in Dhaka that <span>turns your idea into a product.</span></h1>
              <p className="body-3 hero-description">No Antenna is a software development company in Dhaka, Bangladesh. We build custom software, SaaS products, premium websites, web and mobile apps, games, and animated content, and we help businesses in Bangladesh and beyond expand their teams through staff augmentation.</p>
              <a className="primary-button button-md" href="#discussion">Book a strategic discussion</a>
              <p className="hero-note caption-2">Tell us what you are building. We will start with the right questions.</p>
            </div>
            <div className="hero-art" role="img" aria-label="Animated illustration of code becoming a useful digital product" data-reveal>
              <div className="art-outer">
                <div className="art-topline"><span>NO ANTENNA / PROJECT THINKING</span><span>01 / 03</span></div>
                <div className="art-stage">
                  <span className="art-kicker">FROM IDEA TO WORKING SOFTWARE</span>
                  <div className="code-window" aria-hidden="true">
                    <div className="code-window-bar"><span className="window-dots"><i /><i /><i /></span><span>product.tsx</span><span>● BUILDING</span></div>
                    <div className="code-lines">
                      <div className="code-line"><span>01</span><code><b>const</b> idea <em>=</em> {'{'}</code></div>
                      <div className="code-line"><span>02</span><code>  <strong>purpose</strong>: <q>solve a real need</q>,</code></div>
                      <div className="code-line"><span>03</span><code>  <strong>experience</strong>: <q>make it useful</q></code></div>
                      <div className="code-line"><span>04</span><code>{'}'}</code></div>
                      <div className="code-line"><span>05</span><code><b>export</b> <em>default</em> <span className="code-function">build</span>(idea) <span className="code-cursor" /></code></div>
                    </div>
                    <div className="code-preview"><span className="code-preview-icon">&lt;/&gt;</span><span><strong>Thoughtful code.</strong><small>Useful outcomes.</small></span><span className="code-preview-check">✓</span></div>
                  </div>
                </div>
                <div className="art-steps"><div><span>01</span><strong>Understand</strong><small>Business and users</small></div><div><span>02</span><strong>Shape</strong><small>Scope and priorities</small></div><div><span>03</span><strong>Build</strong><small>Product and launch</small></div></div>
                <div className="art-bottom"><span>Strategy first. Thoughtful execution.</span></div>
              </div>
              <span className="art-caption caption-5">A simple view of how every project begins.</span>
            </div>
          </div>
          <div className="hero-footer container"><span>SOFTWARE DEVELOPMENT</span><span>DESIGN × ENGINEERING × BUSINESS</span><span>BANGLADESH / GLOBAL</span></div>
        </section>

        <section className="intro-section light-section" aria-labelledby="intro-heading">
          <div className="container intro-grid" data-reveal><div className="section-identity"><span className="section-icon idea-icon" aria-hidden="true"><LightbulbFilament size={32} weight="duotone" /></span><p className="section-label caption-3">01 / THE IDEA</p></div><div><h2 id="intro-heading" className="heading-3">Technology should move your business forward, without adding complexity.</h2><p className="body-3">Whether you are improving an established operation or launching something new, we start by understanding the problem behind the request. Then we turn that understanding into a practical digital experience.</p></div></div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-heading">
          <div className="container"><div className="section-header" data-reveal><div className="section-identity"><span className="section-icon build-icon" aria-hidden="true"><BracketsCurly size={32} weight="duotone" /></span><p className="section-label caption-3">02 / HOW WE HELP</p></div><div><h2 id="services-heading" className="heading-2">The right team for<br />the work ahead.</h2><p className="body-3">Seven focused services, connected by one idea: the work should make a meaningful difference to the people using it.</p></div></div>
            <div className="service-grid">{services.map(([number, title, description, detail]) => (
              <article className="service-card" key={number} data-reveal><div className="service-top"><span className="caption-3">{number}</span></div><div><h3 className="heading-5">{title}</h3><p className="body-3">{description}</p></div><span className="service-detail caption-2">{detail}</span>{serviceLinks[number] && <a className="text-link button-md" href={serviceLinks[number][0]}>{serviceLinks[number][1]}</a>}</article>
            ))}</div>
          </div>
        </section>

        <section className="technology-section light-section" aria-labelledby="technology-heading">
          <div className="container">
            <div className="technology-heading" data-reveal>
              <p className="section-label caption-3">TECHNOLOGY STACK / BUILT FOR THE BRIEF</p>
              <div><h2 id="technology-heading" className="heading-2">The right tools for<br />the right idea.</h2><p className="body-3">From software and SaaS to mobile, games, and motion, the technology should serve the product. Here is a view of modern tools we can consider based on the goals and scope of each project.</p></div>
            </div>
            <div className="technology-grid">
              {technologyGroups.map((group) => (
                <article className="technology-card" key={group.number} data-reveal>
                  <div className="technology-card-head"><span className="technology-index caption-3">{group.number} / 04</span><span className="technology-trace" aria-hidden="true"><i /><i /><i /></span></div>
                  <h3 className="heading-5">{group.title}</h3>
                  <p className="body-6">{group.detail}</p>
                  <ul className="technology-list">
                    {group.tools.map(([name, icon]) => <li key={name}><span className="technology-logo"><img src={`/tech/${icon}.svg`} alt="" width="26" height="26" loading="lazy" /></span><span>{name}</span></li>)}
                  </ul>
                </article>
              ))}
            </div>
            <p className="technology-note body-6" data-reveal>Every stack is selected for the product, the people using it, and the long-term plan.</p>
          </div>
        </section>

        <section className="product-section" id="product" aria-labelledby="product-heading">
          <div className="container product-grid">
            <div className="product-copy" data-reveal><p className="section-label caption-3">03 / OUR PRODUCT</p><p className="product-tag caption-3">FROM NO ANTENNA</p><h2 id="product-heading" className="heading-2">Meet Athlo Club.</h2><p className="body-3">Our sports platform brings players and venues closer to the game. It is one example of how we turn a focused idea into a digital product of our own.</p><a className="product-link button-md" href="https://www.athlo.club/" target="_blank" rel="noopener noreferrer">Explore Athlo Club</a> <a className="text-link button-md" href="/work/athlo-club">Read the case study</a></div>
            <div className="product-visual" data-reveal>
              <span className="caption-3">FEATURED PRODUCT / 001</span>
              <a className="athlo-feature" href="https://www.athlo.club/" target="_blank" rel="noopener noreferrer" aria-label="Visit www.athlo.club">
                <span className="athlo-motion-ring" aria-hidden="true" />
                <span className="athlo-logo-card"><img src="/athlo-club-logo.webp" alt="Athlo Club, The Game is Always On" /></span>
                <span className="athlo-address button-md">www.athlo.club</span>
              </a>
              <div className="product-visual-footer"><span>ATHLO CLUB · THE GAME IS ALWAYS ON</span></div>
            </div>
          </div>
        </section>

        <section className="statement-section light-section" aria-label="Our point of view">
          <div className="container statement-inner" data-reveal>
            <p className="section-label caption-3">A SIMPLE PRINCIPLE</p>
            <div className="statement-content">
              <p className="heading-3 statement-copy">{statement.split(" ").map((word, i) => <span className="statement-word" key={i}>{word} </span>)}</p>
              <div className="statement-mark" aria-hidden="true"><span className="statement-ring" /><img src="/no-antenna-mark.webp" alt="" /></div>
            </div>
            <div className="statement-rule"><span>CLARITY BEFORE CODE</span><span>NO ANTENNA</span></div>
          </div>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-heading">
          <div className="container"><div className="section-header" data-reveal><p className="section-label caption-3">04 / HOW WE WORK</p><div><h2 id="approach-heading" className="heading-2">From the first conversation<br />to the next release.</h2><p className="body-3">A straightforward process keeps business goals, product decisions, and delivery in the same conversation.</p></div></div>
            <div className="process-grid">
              <article data-reveal><span className="process-number">01</span><h3 className="heading-5">Discover the real need</h3><p className="body-3">We discuss users, current challenges, desired outcomes, and what success should look like.</p></article>
              <article data-reveal><span className="process-number">02</span><h3 className="heading-5">Define the right scope</h3><p className="body-3">We organize the work into priorities, decisions, and a delivery plan that fits the product.</p></article>
              <article data-reveal><span className="process-number">03</span><h3 className="heading-5">Design, build, improve</h3><p className="body-3">We create the experience, develop the product, review progress, and refine what matters.</p></article>
            </div>
          </div>
        </section>

        <section className="about-section light-section" id="about" aria-labelledby="about-heading">
          <div className="container about-grid"><div className="about-visual" data-reveal><span className="about-visual-label caption-3">A BUSINESS FIRST MINDSET</span><div className="decision-map"><div className="decision-point"><span className="decision-index">01</span><div><strong>Understand the challenge</strong><small>What needs to change, and for whom?</small></div></div><div className="decision-point"><span className="decision-index">02</span><div><strong>Choose the priorities</strong><small>What will create value first?</small></div></div><div className="decision-point"><span className="decision-index">03</span><div><strong>Build the right thing</strong><small>What can the team use and grow?</small></div></div></div><span className="about-visual-bottom caption-3">THINK CLEARLY. BUILD WELL.</span></div><div className="about-copy" data-reveal><p className="section-label caption-3">05 / WHO WE ARE</p><h2 id="about-heading" className="heading-2">A technology partner that starts with your business.</h2><p className="body-3">No Antenna is a software development company serving local and international clients. We bring product thinking to custom development, SaaS, websites, and applications so the work begins with a clear purpose.</p><a href="#discussion" className="text-link button-md">Start a conversation</a></div></div>
        </section>

        <section className="blog-section" id="blog" aria-labelledby="blog-heading">
          <div className="container">
            <div className="blog-section-head" data-reveal>
              <div><p className="section-label caption-3">06 / INSIGHTS</p><h2 className="heading-2" id="blog-heading">Ideas for a better build.</h2></div>
              <p className="body-3">Practical thinking on software, automation, and the decisions behind useful digital products.</p>
            </div>
            <article className="blog-feature" data-reveal>
              <a className="blog-feature-image" href="/blog/what-is-staff-augmentation-guide-for-software-teams" aria-label="Read What Is Staff Augmentation"><img src="/staff-augmentation.svg" alt="Diagram of who does what in staff augmentation: your team directs the work, the provider employs the engineers, and both agree roles, communication and IP ownership in writing" loading="lazy" /></a>
              <div className="blog-feature-copy"><p className="caption-3 blog-kicker">STAFF AUGMENTATION <span>·</span> DECEMBER 2, 2026</p><h3 className="heading-3"><a href="/blog/what-is-staff-augmentation-guide-for-software-teams">What Is Staff Augmentation? A Practical Guide for Software Teams</a></h3><p className="body-3">How adding engineers to your team works, how it differs from outsourcing and freelancers, and what to check in the contract before you sign.</p><a className="text-link button-md" href="/blog/what-is-staff-augmentation-guide-for-software-teams">Read the article</a></div>
            </article>
            <ul className="guide-list" aria-label="More guides for buyers" data-reveal>
              <li><a href="/blog/custom-software-vs-off-the-shelf-how-to-decide"><span className="caption-3">BUY OR BUILD</span><strong>Custom Software vs Off-the-Shelf: How to Decide</strong></a></li>
              <li><a href="/blog/how-to-choose-a-custom-software-development-partner"><span className="caption-3">CHOOSING A PARTNER</span><strong>How to Choose a Custom Software Development Partner</strong></a></li>
              <li><a href="/blog/app-development-cost-in-bangladesh"><span className="caption-3">APPS / PRICING</span><strong>How Much Does App Development Cost in Bangladesh?</strong></a></li>
              <li><a href="/blog/saas-mvp-development-what-to-build-first"><span className="caption-3">SAAS</span><strong>SaaS MVP Development: What to Build First</strong></a></li>
            </ul>
            <a className="blog-all-link caption-1" href="/blog">View all insights</a>
          </div>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-heading">
          <div className="container faq-grid"><div data-reveal><p className="section-label caption-3">07 / GOOD TO KNOW</p><h2 id="faq-heading" className="heading-2">A few useful answers.</h2><p className="body-3">Have a different question? Bring it to the discussion.</p></div><div className="faq-list" data-reveal>{faqs.map(([question, answer], index) => <div className="faq-item" key={question}><h3><button className="faq-trigger title-2" type="button" aria-expanded={openFaq === index} aria-controls={"faq-answer-" + index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>{question}<span aria-hidden="true">{openFaq === index ? "−" : "+"}</span></button></h3><div className="faq-answer body-3" id={"faq-answer-" + index} hidden={openFaq !== index}>{answer}</div></div>)}</div></div>
        </section>

        <section className="discussion-section light-section" id="discussion" aria-labelledby="discussion-heading">
          <div className="container discussion-grid"><div className="discussion-copy" data-reveal><p className="section-label caption-3">08 / LET US TALK</p><h2 id="discussion-heading" className="heading-2">Let us make the first conversation count.</h2><p className="body-3">Tell us what you want to build or improve. Share a preferred time, and we will follow up to confirm the discussion by email.</p><div className="contact-box"><span className="caption-3">PREFER EMAIL OR PHONE?</span><a className="title-2" href="mailto:contact@noantenna.com">contact@noantenna.com</a><a className="title-2" href="tel:+8801886500133">+880 1886 500133</a><p className="contact-box-meta caption-2">Dhaka, Bangladesh · Open every day, 9:00 AM to 7:00 PM (GMT+6)</p></div></div>
            <div className="form-card" data-reveal><div className="form-heading"><span className="caption-3">STRATEGIC DISCUSSION</span><h3 className="heading-5">Request a time to talk.</h3><p className="body-6">A requested time is confirmed only when we reply by email.</p></div>
              {formState === "success" ? <div className="form-success" role="status"><span className="success-mark">✓</span><h4 className="heading-6">Your request was sent.</h4><p className="body-3">Thank you. We will review the details and contact you by email to confirm a time.</p><button type="button" className="text-link button-md" onClick={() => setFormState("idle")}>Send another request</button></div> : <form onSubmit={submitInquiry}>
                <div className="form-row"><label className="form-field"><span className="body-4">Your name *</span><input name="name" type="text" autoComplete="name" maxLength={100} required placeholder="Your full name" /></label><label className="form-field"><span className="body-4">Work email *</span><input name="email" type="email" autoComplete="email" maxLength={160} required placeholder="you@company.com" /></label></div>
                <div className="form-row"><label className="form-field"><span className="body-4">Company</span><input name="company" type="text" autoComplete="organization" maxLength={120} placeholder="Company or project name" /></label><label className="form-field"><span className="body-4">Location *</span><select name="market" defaultValue="" required><option value="" disabled>Select a location</option><option value="Bangladesh">Bangladesh</option><option value="International">Outside Bangladesh</option></select></label></div>
                <label className="form-field"><span className="body-4">What are you planning? *</span><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map((service) => <option key={service[0]} value={service[1]}>{service[1]}</option>)}<option value="Not sure yet">Not sure yet</option></select></label>
                <label className="form-field"><span className="body-4">Tell us about it *</span><textarea name="brief" minLength={15} maxLength={2000} required rows={4} placeholder="The problem, your idea, or the outcome you want" /></label>
                <label className="form-field"><span className="body-4">Preferred date, time, and time zone *</span><input name="availability" type="text" maxLength={180} required placeholder="For example, Tuesday afternoon, Bangladesh time" /></label>
                <label className="consent-field body-6"><input type="checkbox" name="consent" value="yes" required /><span>I agree that No Antenna may use these details to respond to my inquiry. See the <a href="/privacy">privacy notice</a>.</span></label>
                <div className="honeypot" aria-hidden="true"><label>Website <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
                {formState === "error" && <div className="form-error body-6" role="alert"><p>{formError} Your details are still here.</p><a className="text-link button-md" href={emailFallback}>Open a prefilled email to send your request</a></div>}
                <button className="primary-button button-md form-button" type="submit" disabled={formState === "sending"}>{formState === "sending" ? "Sending request…" : "Request a discussion"}</button>
              </form>}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="container footer-top"><div><a className="footer-brand" href="#top" aria-label="No Antenna home"><img src="/no-antenna-wordmark.webp" alt="No Antenna" /></a><p className="body-6">Software built for what comes next.</p></div><div className="footer-contact"><div className="footer-nap"><a className="footer-email title-2" href="mailto:contact@noantenna.com">contact@noantenna.com</a><a className="footer-phone title-2" href="tel:+8801886500133">+880 1886 500133</a><p className="footer-hours caption-2">Dhaka, Bangladesh · Open every day, 9:00 AM to 7:00 PM (GMT+6)</p></div><nav className="footer-social" aria-label="Social media"><a href="https://web.facebook.com/noantenna1/" target="_blank" rel="noopener noreferrer"><FacebookLogo size={20} weight="fill" aria-hidden="true" />Facebook</a><a href="https://www.linkedin.com/company/noantenna/" target="_blank" rel="noopener noreferrer"><LinkedinLogo size={20} weight="fill" aria-hidden="true" />LinkedIn</a><a href="https://www.instagram.com/no.antenna" target="_blank" rel="noopener noreferrer"><InstagramLogo size={20} weight="regular" aria-hidden="true" />Instagram</a></nav></div></div><nav className="container footer-services caption-5" aria-label="Services"><a href="/custom-software-development">Custom software</a><a href="/saas-development">SaaS development</a><a href="/staff-augmentation">Staff augmentation</a><a href="/premium-website-development">Websites</a><a href="/game-development">Games</a><a href="/animated-content-development">Animation</a><a href="/web-and-mobile-app-development">Web &amp; mobile apps</a></nav><div className="container footer-bottom caption-5"><span>© 2026 No Antenna</span><span>Dhaka, Bangladesh · Working globally</span><div><a href="/blog">Blog</a><a href="/careers">Careers</a><a href="/privacy">Privacy</a><CookieSettingsLink /><a href="/terms">Terms</a><a href="#top">Back to top</a></div></div></footer>
    </>
  );
}
