import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog-shell";

const title = "Custom Software vs Off-the-Shelf: How to Decide for Your Business";
const description = "Custom software or off-the-shelf? A plain guide for growing businesses: when to buy, when to build, the costs people forget, a middle path and five questions.";
const articleUrl = "https://www.noantenna.com/blog/custom-software-vs-off-the-shelf-how-to-decide";
const published = "2026-12-24T00:00:00+06:00";

export const metadata: Metadata = {
  title: "Custom Software vs Off-the-Shelf: How to Decide | No Antenna",
  description,
  keywords: [
    "custom software vs off the shelf",
    "custom software vs off-the-shelf software",
    "bespoke software vs off the shelf",
    "build vs buy software",
    "should I build custom software",
    "when to choose custom software",
    "custom software development Bangladesh",
  ],
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    type: "article",
    publishedTime: published,
    authors: ["No Antenna"],
    images: ["https://www.noantenna.com/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.noantenna.com/og-image.png"],
  },
};

const faqs: [string, string][] = [
  ["Is custom software more expensive than off-the-shelf software?", "Usually more upfront, because you pay for the build instead of renting a product. Off-the-shelf products often charge licence fees that repeat and can grow with the number of users. Compare the cost over three years: for custom work include maintenance, hosting and support, and for a product include licences, customisation, training and the staff time lost to workarounds."],
  ["How long does custom software take compared with buying a product?", "A ready-made product can usually be set up faster, because it already exists. Custom work has to be scoped and built, and the time depends on how complex the core process is. For reference, we built the first version of our own product, Athlo Club, in 15 days, because the core loop was clear before anyone wrote code."],
  ["Can I start with off-the-shelf software and move to custom later?", "Yes, and it is often sensible. Using a product first shows which parts of your process really need something different. Before you commit, check how you can export your data, so a later move does not trap it."],
  ["What is the middle option between custom and off-the-shelf?", "Use a ready-made product for the standard parts of your business, build only the part that is specific to you, and connect the two. This keeps the cost and delivery time of custom work down while giving you the piece that a product cannot."],
  ["Who owns custom software once it is built?", "It should be you, but only if the contract says so. Ask for a written assignment of the source code and related work once you have paid, and have a lawyer review the document."],
  ["How much does custom software cost at No Antenna?", "Projects we scope as web or mobile apps typically run from $500 to $10,000 USD, with the same pricing for clients in Bangladesh and abroad. Larger systems are priced after we understand the scope, so we do not state a figure for them here."],
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      headline: title,
      description,
      image: "https://www.noantenna.com/custom-vs-off-the-shelf.svg",
      datePublished: published,
      dateModified: published,
      inLanguage: "en",
      mainEntityOfPage: articleUrl,
      about: [
        { "@type": "Thing", name: "Custom software development" },
        { "@type": "Thing", name: "Commercial off-the-shelf software" },
      ],
      author: { "@type": "Organization", name: "No Antenna", url: "https://www.noantenna.com" },
      publisher: {
        "@type": "Organization",
        "@id": "https://www.noantenna.com/#organization",
        name: "No Antenna",
        logo: { "@type": "ImageObject", url: "https://www.noantenna.com/no-antenna-mark.png" },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${articleUrl}#faq`,
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function ArticlePage() {
  return <BlogShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
    <article className="article-page">
      <header className="article-hero"><div className="container">
        <Link className="article-back caption-1" href="/blog">All insights</Link>
        <div className="article-heading">
          <p className="caption-3">CUSTOM SOFTWARE / BUY OR BUILD</p>
          <h1>{title}</h1>
          <p className="article-deck">Most businesses should not build everything from scratch. Here is how to tell when buying a product is enough, when custom software pays off, and when to do both.</p>
          <div className="article-byline"><span>By No Antenna</span><span aria-hidden="true">·</span><time dateTime="2026-12-24">December 24, 2026</time></div>
        </div>
      </div></header>

      <figure className="article-cover container">
        <img src="/custom-vs-off-the-shelf.svg" alt="Three columns: buy off-the-shelf software when the need is common and a product fits most of your process, build custom software when your process is your edge, and combine both by buying the standard parts and building only the part that is yours" />
        <figcaption>Match the option to how specific your process is.</figcaption>
      </figure>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Article sections">
          <span className="caption-3">IN THIS ARTICLE</span>
          <nav>
            <a href="#short-answer">The short answer</a>
            <a href="#meaning">What each option means</a>
            <a href="#buy">When to buy</a>
            <a href="#build">When to build</a>
            <a href="#costs">Costs people forget</a>
            <a href="#middle">The middle path</a>
            <a href="#decide">Five questions</a>
            <a href="#bangladesh">If you are in Bangladesh</a>
            <a href="#with-us">What it looks like with us</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <p className="article-lead">Buy a ready-made product when your need is common and a product already fits most of your process. Build custom software when the way you work is part of your advantage, or when ready-made tools force workarounds that cost more than the build. We sell custom software, so we also tell you plainly when buying is the better choice.</p>

          <h2 id="short-answer">The short answer</h2>
          <p><strong>Buy off-the-shelf software</strong> when the need is common, such as accounting, email or payroll, when you need it running soon, and when a product fits most of what you do without awkward workarounds.</p>
          <p><strong>Build custom software</strong> when your process is specific to your business, when several systems must share data in ways no product supports, when per-user fees would grow past the cost of owning the system, or when you need to control the system and the data.</p>
          <p><strong>Combine the two</strong> when only part of your work is unusual. Buy the standard parts, build the part that is yours, and connect them. This is often the best answer, and it is the one people skip.</p>
          <p>We are No Antenna, a software development company in Dhaka, Bangladesh. We build custom software, SaaS products, websites, web and mobile apps, games and animated content, and every project starts with discovery. Our <Link href="/custom-software-development">custom software development</Link> service is for businesses in Bangladesh and abroad.</p>

          <h2 id="meaning">What each option means</h2>
          <p><strong>Off-the-shelf software</strong> is a ready-made product built for many customers. It may be installed on your own machines or rented as a subscription online. You configure it to fit, but the product itself stays the same for everyone.</p>
          <p><strong>Custom software</strong> is built for one organisation&apos;s process: an internal platform, a business tool, a customer portal or an integration between the systems you already use. You decide what it does, and you can own the result.</p>
          <p><strong>A combination</strong> uses a product for the standard work and adds a small custom layer or integration for what the product cannot do.</p>

          <h2 id="buy">When buying a product is the better choice</h2>
          <p>Ready-made software wins more often than people who sell custom work like to admit. It is usually the right answer in these cases.</p>
          <div className="article-point"><span>01</span><div><h3>The need is common</h3><p>If thousands of businesses do the same thing, a product built for all of them has probably solved it already. Building your own accounting or email system rarely makes sense.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>You need it soon</h3><p>A product exists today. Custom work has to be scoped and built first, which takes longer.</p></div></div>
          <div className="article-point"><span>03</span><div><h3>You have nobody to maintain software</h3><p>Vendors of ready-made products typically provide updates and support, which takes work off your own team. A custom system needs somebody who decides what changes and when.</p></div></div>
          <div className="article-point"><span>04</span><div><h3>You are not sure what you need yet</h3><p>Using a product for a few months shows you which parts of your process fit and which do not. That evidence makes any later custom brief far better.</p></div></div>
          <p>If a standard tool already does the job well, we would rather tell you so in the first conversation than sell you a build you do not need.</p>

          <h2 id="build">When custom software is worth it</h2>
          <p>Custom software tends to pay off when one or more of these is true.</p>
          <p><strong>Your process is your advantage.</strong> If how you quote, schedule, deliver or serve customers is what sets you apart, forcing it into a generic product flattens it.</p>
          <p><strong>You live with workarounds.</strong> Staff export data, retype it and patch gaps with spreadsheets. The hours add up, and they are easy to overlook because nobody invoices them.</p>
          <p><strong>Several systems need to share data.</strong> If the tools you already use do not talk to each other, an integration or a purpose-built system can remove manual steps.</p>
          <p><strong>Per-user fees grow with you.</strong> A subscription priced per person looks small with five users and very different with fifty.</p>
          <p><strong>You need to own or control the system.</strong> With custom software you decide how it changes, and the code can be yours, provided the contract says so.</p>

          <h2 id="costs">The costs people forget on both sides</h2>
          <p>The sticker price rarely settles it. Look at what each route costs over the first three years.</p>
          <div className="article-point"><span>01</span><div><h3>Off-the-shelf: what keeps recurring</h3><p>Licence fees repeat and often grow with the number of users. Add configuration, training, the staff time lost to workarounds, and the effort of moving your data out if you ever switch.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>Custom: what comes after the build</h3><p>Hosting, maintenance, fixes and new features continue after launch. Guides on the topic note that custom projects can take months longer than setting up a product, and that the upfront cost is higher while recurring licence fees can be avoided.</p></div></div>
          <p>Whichever route you lean towards, put real numbers next to each: the licence cost at the headcount you expect in three years, against the build and the yearly cost of keeping it running. Our guide to <Link href="/blog/app-development-cost-in-bangladesh">what app development costs in Bangladesh</Link> shows what we include in a build and what to budget on top.</p>

          <h2 id="middle">A middle path: buy the standard, build the specific</h2>
          <p>Many businesses do not have to pick one. A common approach is to use ready-made software for the general processes and add custom software only for the specific needs, and to review that choice as the business changes.</p>
          <p>In practice, this often means keeping the product you already use, then building one thing around it: an integration between two systems, a customer-facing portal, or a small tool for the single step that your product handles badly. You pay for a narrow build instead of a full system, and you keep the parts that already work.</p>

          <h2 id="decide">Five questions to decide</h2>
          <div className="article-point"><span>01</span><div><h3>Is this need common, or specific to us?</h3><p>Common needs favour a product. Specific ones that affect how you compete favour building.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>Does a product fit most of the process without workarounds?</h3><p>Try a trial with your real data, not the vendor&apos;s demo. Count the steps where your team would still copy and paste.</p></div></div>
          <div className="article-point"><span>03</span><div><h3>What does each route cost over three years?</h3><p>Add up licences at your expected headcount against the build plus the yearly cost of maintenance, hosting and support.</p></div></div>
          <div className="article-point"><span>04</span><div><h3>How soon do you need it working?</h3><p>If the answer is within weeks, buy or combine. If you can wait for the right fit, building becomes realistic.</p></div></div>
          <div className="article-point"><span>05</span><div><h3>Who will own it and maintain it afterwards?</h3><p>Name a person on your side who decides what changes, and agree in writing who owns the code. Without an owner, either route drifts.</p></div></div>

          <h2 id="bangladesh">If you are a business in Bangladesh</h2>
          <p>Three practical checks apply to any product you shortlist. Does it support the payment methods, invoicing and language your customers actually use? Does the vendor offer support in your time zone and working hours? And does its pricing, often set in a foreign currency, still suit your budget as you add users? A product that fails these checks may push you towards a combination or a custom build even when your process is fairly standard.</p>

          <h2 id="with-us">What this looks like with us</h2>
          <p>Every project with us starts with discovery. We look at the business problem, the users and the outcome you want before we propose anything. If a standard tool or a combination would serve you better than a full build, we say so.</p>
          <p>For projects we scope as web or mobile apps, our pricing is public, from <strong>$500 to $10,000 USD</strong>: Starter projects from $500 to $3,000, and fuller products from $3,001 to $10,000. It is the same for clients in Bangladesh and abroad. Larger custom systems are priced after we understand the scope. See our <Link href="/web-and-mobile-app-development">web and mobile app development page</Link> for details.</p>
          <p>For a sense of speed, we built the first version of <Link href="/work/athlo-club">Athlo Club</Link>, our own sports platform, in 15 days as a web app with Android and iOS apps, using React, Flutter and Supabase. That was possible because the core loop was clear before coding began. If you are choosing between routes, our comparison of a <Link href="/compare/software-agency-vs-freelancer-vs-in-house">software agency, a freelancer and an in-house team</Link> and our checklist on <Link href="/blog/how-to-choose-a-custom-software-development-partner">how to choose a custom software development partner</Link> cover the next decision.</p>
          <p className="article-disclosure"><strong>A note on sources and bias:</strong> No Antenna sells custom software, so weigh our view with that in mind. Points about vendor updates and support, combining both approaches, longer build times and recurring licence fees come from guides by Splunk, Capterra and Clutch, read on December 24, 2026, and we have not independently verified them. The $500 to $10,000 range and the Athlo Club build time are our own published figures as of December 2026. This is general guidance, not legal or financial advice.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Not sure whether to buy or build?</h2>
            <p>Tell us what you are trying to fix and which tools you use today. We will start with discovery, and tell you if a product or a combination fits better than a full build.</p>
            <Link className="primary-button button-md" href="/?service=custom-software#discussion">Book a strategic discussion</Link>
            <p><Link href="/custom-software-development">See our custom software development service</Link></p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/blog">Back to all insights</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
