import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog/blog-shell";

const siteUrl = "https://www.noantenna.com";
const path = "/careers";
const url = `${siteUrl}${path}`;
const title = "Careers at No Antenna | Software Company in Dhaka, Bangladesh";
const description = "Careers at No Antenna, a software development company in Dhaka. Open roles: Forward Deployed Engineer (Remote) and Business Development Executive (Hybrid, Dhaka).";
const applyHref = "mailto:contact@noantenna.com?subject=Application%20to%20No%20Antenna";
const roles = [
  { title: "Forward Deployed Engineer", mode: "Remote", subject: "Application%3A%20Forward%20Deployed%20Engineer" },
  { title: "Business Development Executive", mode: "Hybrid, Dhaka", subject: "Application%3A%20Business%20Development%20Executive" },
];

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "No Antenna careers",
    "Forward Deployed Engineer job Bangladesh",
    "Business Development Executive job Dhaka",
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
  ["Is No Antenna hiring right now?", "Yes, for two roles: Forward Deployed Engineer (Remote) and Business Development Executive (Hybrid, Dhaka). You can also send an open application. If your background fits something we are working on, we will get in touch."],
  ["Is the Forward Deployed Engineer role remote?", "Yes. The Forward Deployed Engineer role is remote. The Business Development Executive role is hybrid and based in Dhaka."],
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
          <p className="article-deck">We are a software company in Dhaka that builds custom software, SaaS products, websites, apps, games and animated content. We are hiring a Forward Deployed Engineer (Remote) and a Business Development Executive (Hybrid, Dhaka), and we also read open applications.</p>
          <div className="service-hero-actions" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px", margin: "26px 0 22px" }}>
            <a className="primary-button button-md" href="#openings">See open roles</a>
            <a className="text-link button-md" href="mailto:contact@noantenna.com">contact@noantenna.com</a>
          </div>
          <div className="article-byline"><span>No Antenna, Dhaka, Bangladesh</span><span aria-hidden="true">·</span><span>Open every day, 9:00 AM to 7:00 PM (GMT+6)</span></div>
        </div>
      </div></header>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Page sections">
          <span className="caption-3">ON THIS PAGE</span>
          <nav>
            <a href="#openings">Open roles</a>
            <a href="#work">The work</a>
            <a href="#roles">Not seeing your role?</a>
            <a href="#apply">How to apply</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <h2 id="openings">Open roles</h2>
          <p>We are hiring for two roles. To apply, email <a href="mailto:contact@noantenna.com">contact@noantenna.com</a> using the button under the role you want, and include the items listed under &ldquo;How to apply&rdquo; below.</p>
          {roles.map((r, i) => <div key={r.title} className="article-point"><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{r.title}</h3><p><strong>{r.mode}</strong></p><p><a className="primary-button button-md" href={`mailto:contact@noantenna.com?subject=${r.subject}`}>Apply for this role</a></p></div></div>)}

          <h2 id="work">The work you would be part of</h2>
          <p>Every project at No Antenna starts with discovery: we look at the business problem, the users and the outcome a client wants before we decide what to build. Our <Link href="/custom-software-development">custom software</Link>, <Link href="/saas-development">SaaS</Link>, <Link href="/web-and-mobile-app-development">web and mobile app</Link>, <Link href="/premium-website-development">website</Link>, <Link href="/game-development">game</Link> and <Link href="/animated-content-development">animation</Link> work is done by one team.</p>
          <p>We also build our own products. <Link href="/work/athlo-club">Athlo Club</Link>, a sports platform for players and venues, went from idea to a first version in 15 days as a web app with Android and iOS apps, built with React, Flutter and Supabase.</p>

          <h2 id="roles">Not seeing your role?</h2>
          <p>We also send open applications to the same address. Besides the roles above, the people we work with day to day include Full Stack Engineers, UI/UX designers and Web &amp; Mobile App Developers, and we do game development and animated content, so we are interested in people in those fields too. Tell us what you do and why it belongs in a software company.</p>

          <h2 id="apply">How to apply</h2>
          <p>Email <a href="mailto:contact@noantenna.com?subject=Application%20to%20No%20Antenna">contact@noantenna.com</a> with the role in the subject line (or &ldquo;Application to No Antenna&rdquo; for an open application) and include:</p>
          <p><strong>Your CV</strong> as a PDF or a link.</p>
          <p><strong>Your work.</strong> Links to projects, a portfolio, GitHub or a showreel, and a line on what you did in each.</p>
          <p><strong>The role you are applying for</strong>, or the area you want to work in.</p>
          <p><strong>Where you are based</strong> and when you could start.</p>
          <p><strong>A short note</strong> on something you built or fixed that you are proud of.</p>
          <p>We use your application only to consider you for work at No Antenna. See our <Link href="/privacy">privacy notice</Link>, and email us if you want your application removed.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Want to build with us?</h2>
            <p>Send your CV and links to your work. A short note about what you want to do helps us more than a long cover letter.</p>
            <a className="primary-button button-md" href={applyHref}>Send an application</a>
            <p><a href="tel:+8801886500133">+880 1886 500133</a> · <a href="mailto:contact@noantenna.com">contact@noantenna.com</a></p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/">Back to No Antenna</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
