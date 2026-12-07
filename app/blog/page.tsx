import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "./blog-shell";

export const metadata: Metadata = {
  title: "Blog | No Antenna",
  description: "Practical thinking from No Antenna on SaaS product development, staff augmentation, custom software, business automation, and scoping a first release.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogShell>
    <div className="blog-index-hero"><div className="container">
      <p className="caption-3">NO ANTENNA / INSIGHTS</p>
      <h1>Thinking beyond<br /><em>the template.</em></h1>
      <p>Ideas on building software that fits the work, the people, and the future of a business.</p>
    </div></div>
    <section className="blog-index-list" aria-labelledby="latest-heading"><div className="container">
      <div className="blog-index-rule"><h2 id="latest-heading" className="caption-3">LATEST WRITING</h2><span className="caption-3">04 ARTICLES</span></div>
      <p className="blog-index-note">Choosing how to get software built? Read <Link href="/compare/software-agency-vs-freelancer-vs-in-house">agency vs freelancer vs in-house</Link>.</p>
      <article className="blog-index-card"><Link href="/blog/app-development-cost-in-bangladesh" className="blog-index-image" aria-label="Read How Much Does App Development Cost in Bangladesh"><img src="/app-cost.svg" alt="Two price tiers for web and mobile apps, Starter from $500 to $3,000 and Full product from $3,001 to $10,000, with the five things that move the price" /></Link><div><p className="caption-3">APPS / PRICING &nbsp;·&nbsp; DECEMBER 7, 2026</p><h3><Link href="/blog/app-development-cost-in-bangladesh">How Much Does App Development Cost in Bangladesh?</Link></h3><p>Our published $500 to $10,000 tiers, the five things that move the price, what to budget on top of the build, and how to compare quotes.</p><Link className="text-link button-md" href="/blog/app-development-cost-in-bangladesh">Read the article</Link></div></article>
      <article className="blog-index-card"><Link href="/blog/what-is-staff-augmentation-guide-for-software-teams" className="blog-index-image" aria-label="Read What Is Staff Augmentation"><img src="/staff-augmentation.svg" alt="Diagram of who does what in staff augmentation: your team directs the work, the provider employs the engineers, and both agree roles, communication and IP ownership in writing" /></Link><div><p className="caption-3">STAFF AUGMENTATION &nbsp;·&nbsp; DECEMBER 2, 2026</p><h3><Link href="/blog/what-is-staff-augmentation-guide-for-software-teams">What Is Staff Augmentation? A Practical Guide for Software Teams</Link></h3><p>How it works, how it differs from outsourcing, freelancers and managed services, when it fits, and what to check in the contract before you sign.</p><Link className="text-link button-md" href="/blog/what-is-staff-augmentation-guide-for-software-teams">Read the article</Link></div></article>
      <article className="blog-index-card"><Link href="/blog/saas-mvp-development-what-to-build-first" className="blog-index-image" aria-label="Read SaaS MVP Development"><img src="/saas-mvp.svg" alt="Three columns showing SaaS build order: the core loop to build now, supporting features to build next, and admin dashboards, settings, integrations and mobile apps to leave for later" /></Link><div><p className="caption-3">SAAS &nbsp;·&nbsp; DECEMBER 1, 2026</p><h3><Link href="/blog/saas-mvp-development-what-to-build-first">SaaS MVP Development: What to Build First, and What to Leave Out</Link></h3><p>Most first versions fail from being too wide, not too small. How to find the core loop, what to defer, and what a working first release costs.</p><Link className="text-link button-md" href="/blog/saas-mvp-development-what-to-build-first">Read article</Link></div></article>
      <article className="blog-index-card"><Link href="/blog/beyond-the-box-custom-software-business-automation" className="blog-index-image" aria-label="Read Beyond the Box"><img src="/business-automation.webp" alt="Connected software dashboards and workflows illustrated in blue, teal, and violet" /></Link><div><p className="caption-3">CUSTOM SOFTWARE &nbsp;·&nbsp; NOVEMBER 16, 2026</p><h3><Link href="/blog/beyond-the-box-custom-software-business-automation">Beyond the Box: Why Custom Software is the Ultimate Engine for Business Automation</Link></h3><p>Stop bending your business to fit generic tools. Explore how tailored software can connect workflows and support growth.</p><Link className="text-link button-md" href="/blog/beyond-the-box-custom-software-business-automation">Read article</Link></div></article>
    </div></section>
  </BlogShell>;
}
