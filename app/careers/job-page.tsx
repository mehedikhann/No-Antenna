import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog/blog-shell";
import { applyEmail, deadlineLabel, deadlineValidThrough, jobs, postedDate, postedLabel, siteUrl, type Job } from "./jobs";

export function jobMetadata(job: Job): Metadata {
  const url = `${siteUrl}/careers/${job.slug}`;
  return {
    title: job.metaTitle,
    description: job.metaDescription,
    keywords: job.keywords,
    alternates: { canonical: url },
    openGraph: { title: job.metaTitle, description: job.metaDescription, url, type: "website", images: [`${siteUrl}/og-image.png`] },
    twitter: { card: "summary_large_image", title: job.metaTitle, description: job.metaDescription, images: [`${siteUrl}/og-image.png`] },
  };
}

export default function JobPage({ job }: { job: Job }) {
  const url = `${siteUrl}/careers/${job.slug}`;
  const subject = encodeURIComponent(`Application: ${job.title}`);
  const applyHref = `mailto:${applyEmail}?subject=${subject}`;
  const others = jobs.filter((j) => j.slug !== job.slug);
  const locationLine = job.remote ? `Remote${job.applicantCountry ? `, for candidates based in ${job.applicantCountry}` : ""}` : job.mode;

  const posting: Record<string, unknown> = {
    "@type": "JobPosting",
    "@id": `${url}#job`,
    title: job.title,
    description: job.schemaDescription,
    datePosted: postedDate,
    validThrough: deadlineValidThrough,
    url,
    directApply: false,
    identifier: { "@type": "PropertyValue", name: "No Antenna", value: job.slug },
    hiringOrganization: {
      "@type": "Organization",
      name: "No Antenna",
      sameAs: siteUrl,
      logo: `${siteUrl}/no-antenna-mark.png`,
    },
    ...(job.remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: job.applicantCountry ?? "Bangladesh" },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
          },
        }),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      posting,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "No Antenna", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Careers", item: `${siteUrl}/careers` },
          { "@type": "ListItem", position: 3, name: job.title, item: url },
        ],
      },
    ],
  };

  return <BlogShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <article className="article-page service-landing">
      <header className="article-hero"><div className="container">
        <Link className="article-back caption-1" href="/careers">All careers</Link>
        <div className="article-heading">
          <p className="caption-3">CAREERS / {job.mode.toUpperCase()}</p>
          <h1>{job.title} ({job.mode})</h1>
          <p className="article-deck">{job.deck}</p>
          <div className="service-hero-actions">
            <a className="primary-button button-md" href={applyHref}>Apply for this role</a>
            <a className="text-link button-md" href={`mailto:${applyEmail}`}>{applyEmail}</a>
          </div>
          <div className="article-byline"><span>{locationLine}</span><span aria-hidden="true">·</span><span>Posted {postedLabel}</span><span aria-hidden="true">·</span><span>Apply by {deadlineLabel}</span></div>
        </div>
      </div></header>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Page sections">
          <span className="caption-3">ON THIS PAGE</span>
          <nav>
            <a href="#about">About the role</a>
            <a href="#responsibilities">What you will do</a>
            <a href="#requirements">What we look for</a>
            <a href="#nice">Nice to have</a>
            <a href="#apply">How to apply</a>
          </nav>
          <a className="primary-button button-sm service-aside-cta" href={applyHref}>Apply now</a>
        </aside>

        <div className="article-body">
          <h2 id="about">About the role</h2>
          {job.about.map((t) => <p key={t}>{t}</p>)}
          <p><strong>Where:</strong> {locationLine}. <strong>Company:</strong> No Antenna, a software development company in Dhaka, Bangladesh. <strong>Apply by:</strong> {deadlineLabel}.</p>

          <h2 id="responsibilities">What you will do</h2>
          <ul className="job-list">{job.responsibilities.map((t) => <li key={t}>{t}</li>)}</ul>

          <h2 id="requirements">What we look for</h2>
          <ul className="job-list">{job.requirements.map((t) => <li key={t}>{t}</li>)}</ul>

          <h2 id="nice">Nice to have</h2>
          <ul className="job-list">{job.niceToHave.map((t) => <li key={t}>{t}</li>)}</ul>

          <h2 id="apply">How to apply</h2>
          <p>Applications close on <strong>{deadlineLabel}</strong>. Email <a href={applyHref}>{applyEmail}</a> with the subject line &ldquo;Application: {job.title}&rdquo; and include:</p>
          <ul className="job-list">
            <li>Your CV, as a PDF or a link.</li>
            <li>Links to your work, such as a portfolio, GitHub, LinkedIn or live products, and a line on what you did in each.</li>
            <li>Where you are based and when you could start.</li>
            <li>A short note on why you want this role.</li>
          </ul>
          <p>We review applications and contact shortlisted candidates by email or phone. We use your application only to consider you for work at No Antenna. See our <Link href="/privacy">privacy notice</Link>, and email us if you want your application removed.</p>
          <p>Want to know more about us first? See our <Link href="/custom-software-development">custom software development</Link> and <Link href="/web-and-mobile-app-development">web and mobile app development</Link> services, or the <Link href="/work/athlo-club">Athlo Club case study</Link>.</p>

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Apply for the {job.title} role</h2>
            <p>Send your CV and links to your work by {deadlineLabel}.</p>
            <a className="primary-button button-md" href={applyHref}>Apply for this role</a>
            <p className="service-contact-alt">Questions? <a href={`mailto:${applyEmail}`}>{applyEmail}</a> · <a href="tel:+8801886500133">+880 1886 500133</a></p>
          </div>
          {others.map((o) => <p key={o.slug}>Also hiring: <Link href={`/careers/${o.slug}`}>{o.title} ({o.mode})</Link>.</p>)}
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/careers">Back to all careers</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
