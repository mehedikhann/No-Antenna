import Link from "next/link";
import type { ReactNode } from "react";
import BlogShell from "./blog/blog-shell";

const siteUrl = "https://www.noantenna.com";

export type ServiceSection = { id: string; heading: string; nav: string; content: ReactNode };

export type ServicePageProps = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  deck: string;
  serviceName: string;
  serviceType: string;
  formService: string;
  updated: string;
  updatedLabel: string;
  sections: ServiceSection[];
  faqs: [string, string][];
  ctaHeading: string;
  ctaText: string;
};

export function serviceMetadata(p: Pick<ServicePageProps, "path" | "title" | "description">) {
  const url = `${siteUrl}${p.path}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      type: "website" as const,
      images: [`${siteUrl}/og-image.png`],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: p.title,
      description: p.description,
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

export default function ServicePage(p: ServicePageProps) {
  const url = `${siteUrl}${p.path}`;
  const formHref = `/?service=${p.formService}#discussion`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: p.title,
        description: p.description,
        inLanguage: "en",
        dateModified: p.updated,
        isPartOf: { "@id": `${siteUrl}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: p.serviceName,
        serviceType: p.serviceType,
        description: p.description,
        url,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: [{ "@type": "Country", name: "Bangladesh" }, { "@type": "Place", name: "Worldwide" }],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "No Antenna", item: siteUrl },
          { "@type": "ListItem", position: 2, name: p.serviceName, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: p.faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };

  return <BlogShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <article className="article-page service-landing">
      <header className="article-hero"><div className="container">
        <Link className="article-back caption-1" href="/">No Antenna home</Link>
        <div className="article-heading">
          <p className="caption-3">{p.eyebrow}</p>
          <h1>{p.h1}</h1>
          <p className="article-deck">{p.deck}</p>
          <div className="service-hero-actions">
            <Link className="primary-button button-md" href={formHref}>Book a strategic discussion</Link>
            <a className="text-link button-md" href="mailto:contact@noantenna.com">Or email contact@noantenna.com</a>
          </div>
          <div className="article-byline"><span>No Antenna, Dhaka, Bangladesh</span><span aria-hidden="true">·</span><span>Open every day, 9:00 AM to 7:00 PM (GMT+6)</span><span aria-hidden="true">·</span><span>Last reviewed {p.updatedLabel}</span></div>
        </div>
      </div></header>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Page sections">
          <span className="caption-3">ON THIS PAGE</span>
          <nav>
            {p.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.nav}</a>)}
            <a href="#faq">FAQ</a>
          </nav>
          <Link className="primary-button button-sm service-aside-cta" href={formHref}>Request a discussion</Link>
        </aside>

        <div className="article-body">
          {p.sections.map((s, i) => <section key={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={s.id}><span id={`${s.id}-h`}>{s.heading}</span></h2>
            {s.content}
            {i === 1 && <aside className="service-inline-cta" aria-label="Book a discussion">
              <p>Ready to talk it through? Share a preferred time and we reply by email to confirm.</p>
              <Link className="primary-button button-md" href={formHref}>Book a strategic discussion</Link>
            </aside>}
          </section>)}

          <h2 id="faq">Frequently asked questions</h2>
          {p.faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>{p.ctaHeading}</h2>
            <p>{p.ctaText}</p>
            <Link className="primary-button button-md" href={formHref}>Book a strategic discussion</Link>
            <p className="service-contact-alt">Prefer to reach us directly? <a href="mailto:contact@noantenna.com">contact@noantenna.com</a> · <a href="tel:+8801886500133">+880 1886 500133</a> · <a href="https://wa.me/8801886500133" rel="noopener noreferrer" target="_blank">WhatsApp</a>. Open every day, 9:00 AM to 7:00 PM (GMT+6).</p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/">Back to No Antenna</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
