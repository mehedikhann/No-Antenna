import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog-shell";

const title = "How Much Does App Development Cost in Bangladesh?";
const description = "Web and mobile apps at No Antenna typically cost $500 to $10,000 USD. What drives the price, what to budget on top, and how to compare quotes.";
const articleUrl = "https://www.noantenna.com/blog/app-development-cost-in-bangladesh";

export const metadata: Metadata = {
  title: `${title} | No Antenna`,
  description,
  keywords: [
    "app development cost in Bangladesh",
    "mobile app development cost in Bangladesh",
    "how much does it cost to build an app",
    "web and mobile app development pricing",
    "app development company Bangladesh",
  ],
  alternates: { canonical: articleUrl },
  openGraph: {
    title,
    description,
    url: articleUrl,
    type: "article",
    publishedTime: "2026-12-07T00:00:00+06:00",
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
  ["How much does it cost to build an app in Bangladesh?", "At No Antenna, web and mobile app projects typically run from $500 to $10,000 USD. Starter projects, such as a small app with a few core features, run from $500 to $3,000. Full products, such as multi-feature apps, web and mobile together, or apps with integrations, run from $3,001 to $10,000. The final figure is set in a proposal once we understand your scope."],
  ["Do clients outside Bangladesh pay more?", "No. The same pricing applies to clients in Bangladesh and in other countries, and prices are quoted in US dollars."],
  ["What makes one app cost more than another?", "The number of features and screens, whether you need a web app, a mobile app or both, integrations with other systems, design needs, and the timeline."],
  ["Is the app store fee included in the price?", "No. Apple charges $99 a year for its Developer Program and Google charges a one-time $25 registration fee for Google Play. These are paid to Apple and Google, and they can change, so check each store's own page before paying."],
  ["Can I get a quote without a full specification?", "Yes. A clear business problem or product idea is enough to begin. We use the first discussion to understand the goal, the users and the scope."],
  ["Do you build e-commerce apps?", "An app that sells products usually involves a catalogue, payments and integrations, and those are the parts that move the price. Tell us what you want to sell and how, and we will scope it and say early if it falls outside our $500 to $10,000 range."],
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      headline: title,
      description,
      image: "https://www.noantenna.com/app-cost.svg",
      datePublished: "2026-12-07T00:00:00+06:00",
      dateModified: "2026-12-07T00:00:00+06:00",
      inLanguage: "en",
      mainEntityOfPage: articleUrl,
      about: [
        { "@type": "Thing", name: "Mobile app development" },
        { "@type": "Thing", name: "Software development pricing" },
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
          <p className="caption-3">APPS / PRICING</p>
          <h1>{title}</h1>
          <p className="article-deck">At No Antenna, web and mobile apps typically cost between $500 and $10,000 USD. Here is what moves a project within that range, and what to budget on top.</p>
          <div className="article-byline"><span>By No Antenna</span><span aria-hidden="true">·</span><time dateTime="2026-12-07">December 7, 2026</time></div>
        </div>
      </div></header>

      <figure className="article-cover container">
        <img src="/app-cost.svg" alt="Two price tiers for web and mobile apps, Starter from $500 to $3,000 and Full product from $3,001 to $10,000, with the five things that move the price: features and screens, web or mobile or both, integrations, design needs and timeline" />
        <figcaption>Two published tiers, and five things that decide which one you are in.</figcaption>
      </figure>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Article sections">
          <span className="caption-3">IN THIS ARTICLE</span>
          <nav>
            <a href="#short-answer">The short answer</a>
            <a href="#tiers">The two tiers</a>
            <a href="#drivers">What moves the price</a>
            <a href="#on-top">What to budget on top</a>
            <a href="#compare">Comparing quotes</a>
            <a href="#quote">Getting a quote</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <p className="article-lead">Most people who search for what an app costs get a range so wide it is useless: a few hundred dollars to several hundred thousand. The honest reason is that the question has no single answer until someone knows what the app has to do. What we can do is show our own numbers, say what they cover, and explain what moves a project from one end of the range to the other.</p>

          <h2 id="short-answer">The short answer</h2>
          <p>Web and mobile app projects at No Antenna typically run from <strong>$500 to $10,000 USD</strong>. Prices are quoted in US dollars, and clients in Bangladesh and abroad pay the same rates. Most projects fall in one of two tiers, and the exact figure is set in a proposal once we understand your project.</p>
          <p>This article covers our own pricing. We do not publish an average for the market, because other companies set their own rates and a number we could not source would not help you decide anything.</p>

          <h2 id="tiers">The two tiers</h2>
          <div className="article-point"><span>01</span><div><h3>Starter: $500 to $3,000</h3><p>A small, focused web or mobile app with a few core features. This is the size of a first version that does one job well for one group of users.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>Full product: $3,001 to $10,000</h3><p>A multi-feature product, web and mobile together, or an app with integrations to other systems. This is the range for products with more features, products that connect to other systems, or products that need both a web and a mobile version.</p></div></div>
          <p>If your idea sits outside both tiers, we say so in the first conversation, rather than stretching a quote to fit. Our <Link href="/web-and-mobile-app-development">web and mobile app development page</Link> has the same tiers and the questions we are asked most often.</p>

          <h2 id="drivers">What moves the price</h2>
          <p>Five things decide where a project lands. They are common to most app projects, and they are the questions we ask first.</p>
          <div className="article-point"><span>01</span><div><h3>Features and screens</h3><p>Every feature is something to design, build and test, and every screen is something a person has to understand. The cheapest way to lower a quote is usually to remove a feature, not to negotiate the rate.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>Web, mobile, or both</h3><p>A web app, a mobile app and a pair of both are three different projects. Building both is the main thing that pushes a project into the Full product tier. If your users are on their phones all day, start there; if they work at a desk, a web app may be all you need first.</p></div></div>
          <div className="article-point"><span>03</span><div><h3>Integrations</h3><p>Connecting to payments, messaging, accounting or another company&apos;s system adds work that you cannot see on the screen, and it depends on how well the other system is documented. Each integration is worth naming early.</p></div></div>
          <div className="article-point"><span>04</span><div><h3>Design needs</h3><p>An app that has to look distinctive, follow a brand, or work through a complicated flow takes more design time than one built from standard patterns. Neither is wrong; they are different amounts of work.</p></div></div>
          <div className="article-point"><span>05</span><div><h3>Timeline</h3><p>A fixed launch date can change how a project is planned and staffed. If a date is firm, tell us at the start so the scope and the date can be matched honestly.</p></div></div>
          <p>For mobile work we can consider Flutter, React Native, Swift and Kotlin, and for web work React, Next.js and TypeScript. The choice depends on your goals and scope, and we would rather explain the trade-offs than choose for you silently.</p>

          <h2 id="on-top">What to budget on top of the build</h2>
          <p>The build price is not the only cost of having an app. These sit outside it.</p>
          <p><strong>App store accounts.</strong> Publishing on the Apple App Store needs a membership in the Apple Developer Program, which Apple lists at $99 a year on <a href="https://developer.apple.com/support/enrollment/" rel="noopener noreferrer" target="_blank">its enrolment pages</a>. Google Play charges a one-time $25 registration fee. These are paid to Apple and Google, not to a developer, and they can change, so confirm both on the store&apos;s own page before paying. We recommend the accounts are registered in your company&apos;s name, so that you own the app and can move to another developer later without losing it.</p>
          <p><strong>Running costs.</strong> Most apps need hosting, a database and sometimes paid services for messages, maps or payments. These usually start small and grow with your users. Ask any provider for a list of the services your app will depend on, and who will pay for each.</p>
          <p><strong>After launch.</strong> Phones and operating systems change, and apps need updating to keep working. Ask what support looks like after launch, how long it lasts and what it covers, and get the answer in writing. We talk through delivery and handover before work starts.</p>
          <p className="article-disclosure"><strong>A note on the figures:</strong> the $500 to $10,000 range and the two tiers are No Antenna&apos;s own published pricing as of December 2026. The store fees were checked against Apple&apos;s published figure and common reports of Google&apos;s fee in December 2026, and may have changed since.</p>

          <h2 id="compare">How to compare quotes</h2>
          <p>Two quotes for the &quot;same&quot; app are rarely for the same app. Before you compare numbers, compare these:</p>
          <ul>
            <li><strong>What is listed.</strong> Which features, screens and platforms does each quote cover, line by line?</li>
            <li><strong>What is missing.</strong> Design, testing, store publishing, hosting set-up and handover are sometimes left out.</li>
            <li><strong>Who owns the result.</strong> Ask for written confirmation that the code, designs and accounts belong to your company.</li>
            <li><strong>What happens when the scope changes.</strong> It will change a little. Ask how changes are priced before you sign.</li>
            <li><strong>What support follows launch.</strong> And what it costs, and for how long.</li>
          </ul>
          <p>A quote that is far lower than the others usually leaves something out. A quote that cannot be explained line by line is worth a second question. This is general advice for any provider, not only for us.</p>

          <h2 id="quote">How to get an accurate quote from us</h2>
          <p>You do not need a specification. These five things are enough for a first conversation:</p>
          <ul>
            <li>The problem the app solves, in plain words.</li>
            <li>Who will use it, and roughly how many people.</li>
            <li>Which features you think are essential, and which could wait.</li>
            <li>Whether you need web, mobile or both.</li>
            <li>Any date you are working towards, and any other systems the app must connect to.</li>
          </ul>
          <p>We use the first discussion to understand your goal, your users and your scope. After that we send a proposal and commercial terms, so the number you receive is based on your project and not on a generic price list. If you are still deciding how to get software built at all, our comparison of <Link href="/compare/software-agency-vs-freelancer-vs-in-house">agency, freelancer and in-house teams</Link> sets out the trade-offs. If your idea is a subscription product, read <Link href="/blog/saas-mvp-development-what-to-build-first">what to build first in a SaaS MVP</Link>.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Want a number for your app?</h2>
            <p>Tell us what the app has to do and who it is for. We will tell you which tier it fits, or say plainly if it does not.</p>
            <Link className="primary-button button-md" href="/?service=apps#discussion">Book a strategic discussion</Link>
            <p><Link href="/web-and-mobile-app-development">See our web and mobile app pricing</Link></p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/blog">Back to all insights</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
