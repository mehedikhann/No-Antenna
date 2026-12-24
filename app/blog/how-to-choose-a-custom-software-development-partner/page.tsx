import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../blog-shell";

const title = "How to Choose a Custom Software Development Partner";
const description = "A plain six-step checklist for choosing a custom software development partner: scope, shortlist, proof, communication, delivery, cost and contract.";
const articleUrl = "https://www.noantenna.com/blog/how-to-choose-a-custom-software-development-partner";
const published = "2026-12-08T00:00:00+06:00";

export const metadata: Metadata = {
  title: `${title} | No Antenna`,
  description,
  keywords: [
    "how to choose a custom software development partner",
    "choosing a software development company",
    "software development partner checklist",
    "custom software development company Bangladesh",
    "how to evaluate a software vendor",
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
  ["How do I choose a custom software development partner?", "Define the problem, the users and the result you want. Shortlist a few teams and score them against criteria you agreed in advance. Check their past work, meet the people who would do the work, compare proposals on the same scope, and read the contract for ownership, change control and exit terms."],
  ["How many software vendors should I shortlist?", "Keep the list to a few teams. With more than that, you tend to compare brochures instead of answers."],
  ["Do I need a full specification before I contact a software company?", "No. A clear business problem is enough to begin. Choose a partner that offers discovery, because shaping the idea with you is part of the job."],
  ["What should a custom software contract cover?", "At least three things: who owns the source code and related work once you have paid, how change requests are priced and approved, and how you get your code, documents and access if the relationship ends. Have a lawyer review the final document."],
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
      image: "https://www.noantenna.com/choose-partner.svg",
      datePublished: published,
      dateModified: published,
      inLanguage: "en",
      mainEntityOfPage: articleUrl,
      about: [
        { "@type": "Thing", name: "Custom software development" },
        { "@type": "Thing", name: "Vendor selection" },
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
          <p className="caption-3">CUSTOM SOFTWARE / CHOOSING A PARTNER</p>
          <h1>{title}</h1>
          <p className="article-deck">A six-step checklist for testing any software vendor, including us: scope, shortlist, proof, communication, delivery and contract.</p>
          <div className="article-byline"><span>By No Antenna</span><span aria-hidden="true">·</span><time dateTime="2026-12-08">December 8, 2026</time></div>
        </div>
      </div></header>

      <figure className="article-cover container">
        <img src="/choose-partner.svg" alt="A vendor scorecard with six criteria scored from one to five: understands your problem, relevant past work, technical depth, communication rhythm, security and support, and price clarity and ownership terms, next to four reasons to rule a vendor out early" />
        <figcaption>Agree the criteria and the dealbreakers before the first sales call.</figcaption>
      </figure>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Article sections">
          <span className="caption-3">IN THIS ARTICLE</span>
          <nav>
            <a href="#short-answer">The short answer</a>
            <a href="#problem">1. Define the problem</a>
            <a href="#shortlist">2. Shortlist and score</a>
            <a href="#proof">3. Check past work</a>
            <a href="#people">4. Test the people</a>
            <a href="#delivery">5. Check delivery</a>
            <a href="#cost">6. Compare total cost</a>
            <a href="#contract">The contract</a>
            <a href="#dhaka">Working with a Dhaka team</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <p className="article-lead">The right custom software development partner understands your business problem before writing code, shows you how they work, talks to you in a rhythm that suits you, and agrees in writing who owns what. This checklist gives you a way to test each of those points. We are a team you might hire, so you can hold us to it too.</p>

          <h2 id="short-answer">The short answer</h2>
          <p>Choose in this order: define the problem, shortlist a few teams, check what each can show you, meet the people who would do the work, compare the full delivery and the cost beyond the build, and read the contract. Each step removes a different kind of risk, and skipping one usually means finding the problem later, when it costs more.</p>
          <p>We are No Antenna, a software development company in Dhaka, Bangladesh. We build custom software, SaaS products, premium websites, web and mobile apps, games and animated content, and we provide staff augmentation, all with one team. Every project with us starts with discovery: we look at the business problem, the users and the outcome you want before we propose anything to build.</p>
          <p>Our <Link href="/custom-software-development">custom software development</Link> service covers this work for businesses in Bangladesh and abroad. For projects we scope as web or mobile apps, our pricing is public, from <strong>$500 to $10,000 USD</strong>, and it is the same for clients in Bangladesh and abroad. Details are on our <Link href="/web-and-mobile-app-development">web and mobile app development page</Link>. For larger custom systems we price after we understand the scope, so we do not state a figure here.</p>

          <h2 id="problem">Step 1: Define the problem, the scope and who decides</h2>
          <p>Before you contact any vendor, write the problem in a few plain sentences. Add who will use the software and what result would count as success. A partner can only be judged against something you have defined.</p>
          <p>Then name who decides. Projects slow down when three people each believe they approve the work. Pick one owner for scope and one for budget, and tell every vendor who they are.</p>
          <p>If you are not yet sure that you need a custom build at all, read <Link href="/blog/custom-software-vs-off-the-shelf-how-to-decide">custom software vs off-the-shelf: how to decide</Link> first.</p>
          <p>If you cannot define the scope yet, that is acceptable. Choose a partner that offers discovery, because shaping the idea is part of the job.</p>

          <h2 id="shortlist">Step 2: Build a shortlist and score it</h2>
          <p>Keep the shortlist to a few teams. With more than that, you end up comparing brochures instead of answers.</p>
          <div className="article-point"><span>01</span><div><h3>Criteria and weights</h3><p>Choose six to ten criteria tied to your own risks, and score each vendor from one to five. Typical criteria are understanding of your problem, relevant experience, technical depth, communication, security habits, support after launch, price clarity and ownership terms. Agree the weights before any sales call, so a persuasive presentation cannot change what you care about.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>Dealbreakers</h3><p>Decide in advance what removes a vendor from the list. We suggest four: a price with no discovery behind it, no way to check their past work, vague answers about who owns the code, and a promise that every requirement fits one fixed date.</p></div></div>

          <h2 id="proof">Step 3: Check what they can show you</h2>
          <p>Ask for work that resembles your project in size and type. Where a vendor can arrange it, speak to a client who has finished a project with them, and ask what went wrong and how it was handled, not whether they were happy.</p>
          <p>Where possible, ask for a code sample or have a technical adviser review the architecture approach. If a vendor cannot show past client work, ask what they can offer instead, such as a technical review or a small paid pilot on one defined piece of your project.</p>
          <p>The work we can show publicly today is <Link href="/work/athlo-club">Athlo Club</Link>, a sports platform for players and venues that we built ourselves, as a web app with Android and iOS apps. It shows how we approach a product from our own side. For anything else, ask us what we are able to share.</p>

          <h2 id="people">Step 4: Test communication and technical depth</h2>
          <p>Meet the people who will do the work, not only the sales contact. Give them a real problem from your business and listen to the questions they ask back. A good partner asks about users, data, constraints and what happens if the first version is wrong.</p>
          <p>Also agree the rhythm: how often you meet, who answers day-to-day questions, and which working hours overlap. Overlap in working hours and enforceable contract terms matter more than where the team sits on a map.</p>

          <h2 id="delivery">Step 5: Check the whole delivery chain</h2>
          <p>A capable partner covers discovery, architecture, testing, deployment, security and support after launch. Ask who does each part and whether it is included in the quote. Software that ships without a plan for bugs, updates and hosting becomes a new problem within months.</p>
          <p>Ask how change requests work. New ideas will appear mid-project, so you want a clear way to estimate and decide on them, not a surprise invoice.</p>
          <p>If you want to keep control and only add engineers to your own team, a different model may fit. Our <Link href="/blog/what-is-staff-augmentation-guide-for-software-teams">guide to staff augmentation for software teams</Link> explains when that makes sense, and our comparison of a <Link href="/compare/software-agency-vs-freelancer-vs-in-house">software agency, a freelancer and an in-house team</Link> helps with the wider choice.</p>

          <h2 id="cost">Step 6: Compare the cost beyond the build</h2>
          <p>Compare proposals on the same scope, and look at the cost over the first three years, not the build alone. Hosting, maintenance, fixes and new features all count. A lower quote that leaves out support is often the more expensive option. Our article on <Link href="/blog/app-development-cost-in-bangladesh">what app development costs in Bangladesh</Link> shows what we include and what to budget on top.</p>
          <p>If you cannot verify a vendor&apos;s claims, a small paid pilot is a fair test. Give the team one defined piece of work and judge the communication, the quality and how honest they are about problems.</p>

          <h2 id="contract">What to check in the contract</h2>
          <p>Read the contract for three things in plain terms.</p>
          <ul>
            <li><strong>Ownership.</strong> The source code and related work should clearly belong to you once you have paid.</li>
            <li><strong>Change control.</strong> How new requests are priced and approved.</li>
            <li><strong>Exit terms.</strong> How you get your code, documents and access if you end the relationship.</li>
          </ul>
          <p>Have a lawyer review the final document. This is general guidance and not legal advice, and enforceability depends on the country whose law governs the contract.</p>

          <h2 id="dhaka">Working with a team in Dhaka</h2>
          <p>A Dhaka team can suit you whether you are in Bangladesh or abroad, as long as the working-hours overlap and the contract terms are agreed up front. Ask any vendor, including us, how meetings will be scheduled across time zones and who can be reached when something breaks. We are based in Dhaka (GMT+6), open every day from 9:00 AM to 7:00 PM, and we agree the overlap hours and meeting rhythm with each client.</p>
          <p className="article-disclosure"><strong>A note on the figures:</strong> the $500 to $10,000 range is No Antenna&apos;s own published pricing for web and mobile app projects as of December 2026. The checklist itself is general guidance for choosing any software vendor.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Test us against your checklist</h2>
            <p>Tell us the problem you need solved. We will start with discovery, and you can bring your own scorecard.</p>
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
