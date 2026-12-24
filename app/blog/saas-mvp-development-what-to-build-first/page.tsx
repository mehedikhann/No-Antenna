import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog-shell";

const title = "SaaS MVP Development: What to Build First, and What to Leave Out";
const description = "How to build an MVP for a SaaS startup: find the core loop, decide what to defer, and understand what a working first release costs and takes.";

export const metadata: Metadata = {
  title: "SaaS MVP Development: What to Build First | No Antenna",
  description,
  keywords: [
    "SaaS MVP development",
    "How to build a SaaS product",
    "SaaS product development",
    "MVP scope",
    "MVP for SaaS startup",
    "how to create a SaaS MVP",
    "SaaS MVP design",
    "SaaS development cost",
    "Software development Bangladesh",
  ],
  alternates: { canonical: "https://www.noantenna.com/blog/saas-mvp-development-what-to-build-first" },
  openGraph: {
    title,
    description,
    url: "https://www.noantenna.com/blog/saas-mvp-development-what-to-build-first",
    type: "article",
    publishedTime: "2026-12-01T00:00:00+06:00",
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

const articleUrl = "https://www.noantenna.com/blog/saas-mvp-development-what-to-build-first";

const faqs: [string, string][] = [
  ["What is a SaaS MVP?", "A SaaS MVP is the first working version of a subscription software product. It lets real users complete the one job the product exists for, so you can learn whether people want it before you build the rest."],
  ["How do you create an MVP for a SaaS startup?", "Write the core loop as one sentence, list only what that loop needs, build it end to end with real data, and release it to a small group of first users. Then add features when different people ask for them without being prompted. The sections above set out each step."],
  ["What should a SaaS MVP include?", "One complete loop: a user signs up, does the single job the product exists for, sees the result, and has a reason to come back. Anything that can be removed without breaking that loop belongs in a later release."],
  ["How long does it take to build a SaaS MVP?", "It depends on how complex the core loop is. A narrow single-loop product can reach a usable first version in a few weeks. Payments, real-time features, and regulated data each add meaningful time."],
  ["What should you not build into a first SaaS release?", "Admin dashboards, broad configuration settings, every possible integration, and a mobile app, unless the job itself is mobile. These are cheaper to add after real users exist. Tenant data separation, backups, and regulatory requirements are the exceptions and should be designed in from the start."],
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      headline: title,
      description,
      image: "https://www.noantenna.com/saas-mvp.svg",
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-24T00:00:00+06:00",
      inLanguage: "en",
      mainEntityOfPage: articleUrl,
      about: [
        { "@type": "Thing", name: "SaaS product development" },
        { "@type": "Thing", name: "Minimum viable product" },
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
          <p className="caption-3">SAAS / PRODUCT DEVELOPMENT</p>
          <h1>{title}</h1>
          <p className="article-deck">Most first versions fail from being too wide, not too small. Here is how to find the one thing your product has to do well.</p>
          <div className="article-byline"><span>By No Antenna</span><span aria-hidden="true">·</span><time dateTime="2026-12-01">December 1, 2026</time><span aria-hidden="true">·</span><span>Updated <time dateTime="2026-12-24">December 24, 2026</time></span></div>
        </div>
      </div></header>

      <figure className="article-cover container">
        <img src="/saas-mvp.svg" alt="Three columns showing SaaS build order: the core loop to build now, supporting features to build next, and admin dashboards, settings, integrations and mobile apps to leave for later" />
        <figcaption>A first release is a decision about what not to build yet.</figcaption>
      </figure>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Article sections">
          <span className="caption-3">IN THIS ARTICLE</span>
          <nav>
            <a href="#core-loop">The core loop</a>
            <a href="#version-one">Version one</a>
            <a href="#leave-out">What to defer</a>
            <a href="#exceptions">What you cannot defer</a>
            <a href="#cost">Cost and time</a>
            <a href="#after">After launch</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <p className="article-lead">The usual story about failed SaaS products is that someone built too little. In our experience it is the opposite. A budget gets spread across twelve features, each one arrives at about sixty percent, and none of them is good enough that anyone would miss it. The product launches, people try it once, and nothing brings them back.</p>
          <p>A first release is not a smaller version of the finished product. It is a different thing: the shortest path to finding out whether anyone wants this. That makes scoping a question of subtraction, and subtraction is harder than it sounds when every feature on the list came from a real conversation with a real person.</p>

          <h2 id="core-loop">Find the core loop first</h2>
          <p>Every SaaS product that works has one loop a person repeats. Not a feature list, a loop. An invoicing tool: create an invoice, send it, get paid, see it settle. A booking product: find a slot, reserve it, get reminded, turn up. A support tool: a message arrives, someone answers it, the customer is satisfied, the thread closes.</p>
          <p>Write yours as one sentence. If you cannot, the scope is not ready yet, and building will not clarify it. The sentence is also the test for everything else: take any feature off the list and ask whether the loop still runs without it. If it does, that feature is not version one.</p>
          <p>This sounds obvious written down. It is uncomfortable in practice, because the features that fail this test are often the ones that got someone excited in the first place.</p>

          <h2 id="version-one">What belongs in version one</h2>
          <p>Four things, and they are less than most people expect.</p>

          <div className="article-point"><span>01</span><div><h3>The loop, working properly</h3><p>Not a demo of the loop. The real thing, end to end, with real data, handling the cases that actually happen. One loop that works beats four that nearly work, every time. This is where the majority of the budget should go.</p></div></div>

          <div className="article-point"><span>02</span><div><h3>A way in that does not get in the way</h3><p>Sign up, log in, reset a forgotten password. Use a well-supported authentication provider rather than writing your own. Nobody has ever chosen a product because its login was interesting, and plenty of people have abandoned one because it was not.</p></div></div>

          <div className="article-point"><span>03</span><div><h3>Visible evidence that it worked</h3><p>The user has to see the result of what they did. A confirmation, a number that moved, a document they can open. A product that does its job silently feels broken even when it is working, and silent success is the most common reason a good first version gets poor feedback.</p></div></div>

          <div className="article-point"><span>04</span><div><h3>A way to hear what went wrong</h3><p>Error tracking so you learn about failures before your users report them, and a visible route for people to reach you. In the first months, a short conversation with a confused user is worth more than any analytics dashboard you could build.</p></div></div>

          <h2 id="leave-out">What to leave for later</h2>
          <p>These come up in nearly every scoping conversation, and nearly always belong in a later release.</p>
          <p><strong>The admin dashboard.</strong> For the first stretch of customers, you can run database queries by hand. It is unglamorous and it costs a few minutes a week. Building the dashboard costs weeks.</p>
          <p><strong>Settings for everything.</strong> Every configuration option is a decision you chose not to make, handed to a user who has less context than you do. Pick sensible defaults. Add a setting when enough people ask for a different answer than the one you picked.</p>
          <p><strong>Every integration.</strong> Build the one your first ten customers actually name. A directory of twenty integrations that nobody uses takes months to write and never stops needing maintenance, because other people's APIs change on their schedule and not yours.</p>
          <p><strong>The mobile app.</strong> Unless the job itself happens away from a desk, a responsive web app covers the first version. A mobile app roughly doubles the surface you have to build, test and release, and app store review adds time you do not control.</p>
          <p><strong>Rebuilding for scale you do not have.</strong> Architecture for a million users, written before you have ten, is a cost you pay now against a problem you may never get. Build something clean enough to change.</p>

          <h2 id="exceptions">What you cannot defer</h2>
          <p>Three things are genuinely expensive to retrofit, and cutting them to save time in week one tends to cost far more later.</p>
          <p><strong>Keeping customers' data separate.</strong> How one account's data is isolated from another's is a foundational decision. Changing it after launch means touching every query in the system and migrating live data.</p>
          <p><strong>Backups you have tested.</strong> An untested backup is not a backup. Restore one before launch, not after you need it.</p>
          <p><strong>Anything a regulator requires.</strong> If you handle payments, health records, or personal data under a regime that governs it, those requirements shape the design. They are not a later release.</p>
          <p className="article-disclosure"><strong>A note on this list:</strong> these are the patterns we see repeatedly in scoping conversations, not findings from a formal study. Your product may have a genuine reason to break any of them. The useful part is being able to say what the reason is.</p>

          <h2 id="cost">What a first version costs and how long it takes</h2>
          <p>Both depend on how complex the loop is, which is why a fixed figure quoted before anyone understands the product is usually wrong in one direction or the other.</p>
          <p>For reference, our own <Link href="/web-and-mobile-app-development">web and mobile app projects</Link> typically run from $500 to $3,000 for a focused first version, and $3,001 to $10,000 for a fuller product, at the same rates for clients in Bangladesh and abroad. A narrow single-loop product sits at the lower end. Payments, real-time features, and regulated data each move it up, because each one adds cases that have to be handled correctly rather than merely handled.</p>
          <p>On timelines: we built the first version of <Link href="/work/athlo-club">Athlo Club</Link>, our own sports platform, in 15 days as a web app plus Android and iOS apps, using React, Flutter and Supabase. That was possible because the loop was clear before anyone wrote code. Most of the time saved on a short build is saved during scoping, not during development.</p>

          <h2 id="after">After it is live</h2>
          <p>The launch is where the useful information starts, and the metric that matters is narrower than most dashboards suggest. Signups tell you your marketing worked. What you need to know is whether somebody completed the loop, and then came back and completed it again. That second time is the first real evidence you have built something people want.</p>
          <p>Two habits are worth more than any tool in the first few months. Talk to your first ten users directly, by call or message, not by survey. And add something from the deferred list only when people ask for it twice, unprompted. The first request is a preference. The second one, from a different person, is a pattern.</p>
          <p>Build the loop. Watch what happens. Expand from evidence rather than from the feature list you wrote before you had any.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Working out what your first version should be?</h2>
            <p>Tell us the job your product has to do. We will start with the loop and work out the scope from there.</p>
            <Link className="primary-button button-md" href="/?service=saas#discussion">Book a strategic discussion</Link>
            <p><Link href="/saas-development">About our SaaS product development service</Link></p>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/blog">Back to all insights</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
