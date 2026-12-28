import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog/blog-shell";
import { applyEmail, deadlineLabel, jobs, siteUrl } from "./jobs";

const path = "/careers";
const url = `${siteUrl}${path}`;
const title = "Careers at No Antenna: Software Jobs in Dhaka & Remote";
const description = "Jobs at No Antenna, a software company in Dhaka: Forward Deployed Engineer (Remote) and Business Development Executive (Hybrid, Dhaka). Apply by Feb 28, 2027.";
const applyHref = `mailto:${applyEmail}?subject=Application%20to%20No%20Antenna`;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "No Antenna careers",
    "jobs at No Antenna",
    "software company jobs Dhaka",
    "Forward Deployed Engineer job Bangladesh",
    "Business Development Executive job Dhaka",
    "software developer jobs Bangladesh",
    "remote jobs Bangladesh",
  ],
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [`${siteUrl}/og-image.png`] },
  twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/og-image.png`] },
};

const faqs: [string, string][] = [
  ["Is No Antenna hiring right now?", `Yes, for two roles: Forward Deployed Engineer (Remote) and Business Development Executive (Hybrid, Dhaka). Applications for both close on ${deadlineLabel}. You can also send an open application.`],
  ["What is the application deadline?", `The deadline for both roles is ${deadlineLabel}.`],
  ["How do I apply to No Antenna?", `Email ${applyEmail} with the role in the subject line, your CV, links to your work and a short note about why you want the role. There is no application form to fill in.`],
  ["Is the Forward Deployed Engineer role remote?", "Yes. The Forward Deployed Engineer role is remote. The Business Development Executive role is hybrid and based in Dhaka."],
  ["Where is No Antenna based?", "We are based in Dhaka, Bangladesh (GMT+6) and open every day from 9:00 AM to 7:00 PM."],
  ["I want to hire engineers from No Antenna, not work here. Where do I go?", "That is our staff augmentation service. See the IT staff augmentation page, or book a strategic discussion and tell us the roles you need."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en",
      dateModified: "2026-12-28",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#openings` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#openings`,
      name: "Open roles at No Antenna",
      itemListElement: jobs.map((j, i) => ({ "@type": "ListItem", position: i + 1, name: `${j.title} (${j.mode})`, url: `${url}/${j.slug}` })),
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
      mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
};

export default function CareersPage() {
  return <BlogShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <article className="article-page service-landing">
      <header className="article-hero"><div className="container">
        <Link className="article-back caption-1" href="/">No Antenna home</Link>
        <div className="article-heading">
          <p className="caption-3">CAREERS</p>
          <h1>Careers at No Antenna</h1>
          <p className="article-deck">We are a software company in Dhaka that builds custom software, SaaS products, websites, apps, games and animated content. We are hiring a Forward Deployed Engineer (Remote) and a Business Development Executive (Hybrid, Dhaka). Apply by {deadlineLabel}.</p>
          <div className="service-hero-actions">
            <a className="primary-button button-md" href="#openings">See open roles</a>
            <a className="text-link button-md" href={`mailto:${applyEmail}`}>{applyEmail}</a>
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
          <p>We are hiring for two roles. Applications for both close on <strong>{deadlineLabel}</strong>. Open a role to read the full details and apply.</p>
          {jobs.map((j, i) => <div key={j.slug} className="article-point"><span>{String(i + 1).padStart(2, "0")}</span><div>
            <h3><Link href={`/careers/${j.slug}`}>{j.title}</Link></h3>
            <p><strong>{j.mode}</strong> · Apply by {deadlineLabel}</p>
            <p>{j.summary}</p>
            <p><Link className="primary-button button-md" href={`/careers/${j.slug}`}>View role and apply</Link></p>
          </div></div>)}

          <h2 id="work">The work you would be part of</h2>
          <p>Every project at No Antenna starts with discovery: we look at the business problem, the users and the outcome a client wants before we decide what to build. Our <Link href="/custom-software-development">custom software</Link>, <Link href="/saas-development">SaaS</Link>, <Link href="/web-and-mobile-app-development">web and mobile app</Link>, <Link href="/premium-website-development">website</Link>, <Link href="/game-development">game</Link> and <Link href="/animated-content-development">animation</Link> work is done by one team.</p>
          <p>We also build our own products. <Link href="/work/athlo-club">Athlo Club</Link>, a sports platform for players and venues, went from idea to a first version in 15 days as a web app with Android and iOS apps, built with React, Flutter and Supabase.</p>

          <h2 id="roles">Not seeing your role?</h2>
          <p>We also read open applications at the same address. Besides the roles above, the people we work with day to day include Full Stack Engineers, UI/UX designers and Web &amp; Mobile App Developers, and we do game development and animated content, so we are interested in people in those fields too. Tell us what you do and why it belongs in a software company.</p>

          <h2 id="apply">How to apply</h2>
          <p>Email <a href={`mailto:${applyEmail}`}>{applyEmail}</a> with the role in the subject line (or &ldquo;Application to No Antenna&rdquo; for an open application) and include:</p>
          <ul className="job-list">
            <li>Your CV, as a PDF or a link.</li>
            <li>Links to your work, such as a portfolio, GitHub, LinkedIn, a showreel or live products, and a line on what you did in each.</li>
            <li>The role you are applying for, or the area you want to work in.</li>
            <li>Where you are based and when you could start.</li>
            <li>A short note on something you built or fixed that you are proud of.</li>
          </ul>
          <p>We use your application only to consider you for work at No Antenna. See our <Link href="/privacy">privacy notice</Link>, and email us if you want your application removed.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Want to build with us?</h2>
            <p>Pick a role, or send an open application. Send your CV and links to your work. A short note about what you want to do helps us more than a long cover letter.</p>
            <a className="primary-button button-md" href={applyHref}>Send an application</a>
            <p className="service-contact-alt"><a href="tel:+8801886500133">+880 1886 500133</a> · <a href={`mailto:${applyEmail}`}>{applyEmail}</a></p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/">Back to No Antenna</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
