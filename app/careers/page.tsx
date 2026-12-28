import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog/blog-shell";

const siteUrl = "https://www.noantenna.com";
const path = "/careers";
const url = `${siteUrl}${path}`;
const title = "Careers at No Antenna | Software Company in Dhaka, Bangladesh";
const description = "Work with No Antenna, a software development company in Dhaka. See how to send an open application for engineering, design, game or animation work.";
const applyHref = "mailto:contact@noantenna.com?subject=Application%20to%20No%20Antenna";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "No Antenna careers",
    "software company jobs Dhaka",
    "software developer jobs Bangladesh",
    "jobs at No Antenna",
    "software engineer career Dhaka",
  ],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [`${siteUrl}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}/og-image.png`],
  },
};

const faqs: [string, string][] = [
  ["Is No Antenna hiring right now?", "We do not list open positions on this page at the moment. You can still send an open application. If your background fits something we are working on, we will get in touch."],
  ["How do I apply to No Antenna?", "Email contact@noantenna.com with your CV, links to your work and a short note about what you want to do. There is no application form to fill in."],
  ["Where is No Antenna based?", "We are based in Dhaka, Bangladesh (GMT+6) and open every day from 9:00 AM to 7:00 PM. Tell us where you are located and when you could start."],
  ["I want to hire engineers from No Antenna, not work here. Where do I go?", "That is our staff augmentation service. See the IT staff augmentation page, or book a strategic discussion and tell us the roles you need."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en",
      dateModified: "2026-12-28",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "No Antenna", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Careers", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function CareersPage() {
  return <BlogShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <article className="article-page">
      <header className="article-hero"><div className="container">
        <Link className="article-back caption-1" href="/">No Antenna home</Link>
        <div className="article-heading">
          <p className="caption-3">CAREERS</p>
          <h1>Careers at No Antenna</h1>
          <p className="article-deck">We are a software company in Dhaka that builds custom software, SaaS products, websites, apps, games and animated content. If you want to build things with us, send an open application.</p>
          <div className="service-hero-actions" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px", margin: "26px 0 22px" }}>
            <a className="primary-button button-md" href={applyHref}>Send an open application</a>
            <a className="text-link button-md" href="mailto:contact@noantenna.com">contact@noantenna.com</a>
          </div>
          <div className="article-byline"><span>No Antenna, Dhaka, Bangladesh</span><span aria-hidden="true">·</span><span>Open every day, 9:00 AM to 7:00 PM (GMT+6)</span></div>
        </div>
      </div></header>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Page sections">
          <span className="caption-3">ON THIS PAGE</span>
          <nav>
            <a href="#openings">Current openings</a>
            <a href="#work">The work</a>
            <a href="#roles">Areas we work in</a>
            <a href="#apply">How to apply</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <h2 id="openings">Current openings</h2>
          <p>We do not have positions listed here right now. That can change, and this page will show them when it does. Until then, an open application is the best way to reach us, and we are glad to hear from people whose work we should know about.</p>

          <h2 id="work">The work you would be part of</h2>
          <p>Every project at No Antenna starts with discovery: we look at the business problem, the users and the outcome a client wants before we decide what to build. Our <Link href="/custom-software-development">custom software</Link>, <Link href="/saas-development">SaaS</Link>, <Link href="/web-and-mobile-app-development">web and mobile app</Link>, <Link href="/premium-website-development">website</Link>, <Link href="/game-development">game</Link> and <Link href="/animated-content-development">animation</Link> work is done by one team.</p>
          <p>We also build our own products. <Link href="/work/athlo-club">Athlo Club</Link>, a sports platform for players and venues, went from idea to a first version in 15 days as a web app with Android and iOS apps, built with React, Flutter and Supabase.</p>

          <h2 id="roles">Areas we work in</h2>
          <p>The roles we work with day to day are Forward Deployed Engineer, Full Stack Engineer, UI/UX designer and Web &amp; Mobile App Developer. We also do game development and animated content, so we are interested in people in those fields too.</p>
          <p>If your area is not on that list but you think it belongs in a software company, tell us what you do and why.</p>

          <h2 id="apply">How to apply</h2>
          <p>Email <a href="mailto:contact@noantenna.com?subject=Application%20to%20No%20Antenna">contact@noantenna.com</a> with the subject line &ldquo;Application to No Antenna&rdquo; and include:</p>
          <p><strong>Your CV</strong> as a PDF or a link.</p>
          <p><strong>Your work.</strong> Links to projects, a portfolio, GitHub or a showreel, and a line on what you did in each.</p>
          <p><strong>The area you want to work in</strong>, from the list above or your own.</p>
          <p><strong>Where you are based</strong> and when you could start.</p>
          <p><strong>A short note</strong> on something you built or fixed that you are proud of.</p>
          <p>We use your application only to consider you for work at No Antenna. See our <Link href="/privacy">privacy notice</Link>, and email us if you want your application removed.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Want to build with us?</h2>
            <p>Send your CV and links to your work. A short note about what you want to do helps us more than a long cover letter.</p>
            <a className="primary-button button-md" href={applyHref}>Send an open application</a>
            <p><a href="tel:+8801886500133">+880 1886 500133</a> · <a href="mailto:contact@noantenna.com">contact@noantenna.com</a></p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/">Back to No Antenna</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
