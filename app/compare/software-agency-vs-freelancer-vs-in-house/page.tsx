import type { Metadata } from "next";
import Link from "next/link";
import BlogShell from "../../blog/blog-shell";

const url = "https://www.noantenna.com/compare/software-agency-vs-freelancer-vs-in-house";
const title = "Software Agency vs Freelancer vs In-House Team: How to Choose";
const description = "An agency's honest comparison of three ways to get software built: what each suits, where each struggles, and the costs to ask about first.";
const published = "2026-12-02";

const faqs: [string, string][] = [
  [
    "Is a software agency more expensive than a freelancer?",
    "It depends on the project. In our experience a freelancer's rate is often lower for a narrow task, while an agency's price usually covers design, development, testing and project management together. If the alternative is hiring and managing several freelancers, compare the total cost for the same written scope rather than the rates. We have no verified market figures to quote, so ask each option for a written scope and a total.",
  ],
  [
    "When should a company hire in-house instead of using an agency?",
    "When the software is central to the business, the roadmap will keep running for years, and there is enough work to keep the team busy. You also need someone who can lead engineers. If the work is a single project or demand is still uncertain, an in-house team usually costs more than it returns.",
  ],
  [
    "Can I start with an agency and move in-house later?",
    "Yes, and many products do. Keep the code repository and cloud accounts in your own name from the first day, ask for written documentation, and agree a handover period in the contract. That makes the move a planned step, not a rescue.",
  ],
  [
    "Is No Antenna the right choice for every project?",
    "No. A small, well-defined task, or a single specialist job, is often better handled by a freelancer. A product the business depends on for years may need its own engineers. We would rather tell you that early than take on work that suits a different route.",
  ],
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
      datePublished: published,
      dateModified: published,
      isPartOf: { "@id": "https://www.noantenna.com/#website" },
      publisher: { "@id": "https://www.noantenna.com/#organization" },
      about: [
        { "@type": "Thing", name: "Software development outsourcing" },
        { "@type": "Thing", name: "Hiring software developers" },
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

export const metadata: Metadata = {
  title: `${title} | No Antenna`,
  description,
  keywords: [
    "software agency vs freelancer",
    "agency vs in-house development",
    "hire freelancer or agency",
    "software outsourcing Bangladesh",
    "build in-house development team",
  ],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "article",
    publishedTime: `${published}T00:00:00+06:00`,
    authors: ["No Antenna"],
    images: ["https://www.noantenna.com/og-image.png"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://www.noantenna.com/og-image.png"] },
};

const rows: [string, string, string, string][] = [
  ["Time to start", "Usually quick, because a team already exists", "Quick for one person with the right skill, if they are free", "Slowest: you hire, then onboard"],
  ["Skills covered", "Design, development, testing and project management in one team", "Usually one or two skills; gaps mean finding more people", "Whatever you hire, one role at a time"],
  ["If one person is unavailable", "Others can pick the work up", "Work can stop", "Depends on the size of the team"],
  ["Management effort for you", "Lower: a project manager is part of the service", "Higher: you coordinate scope, quality and handover", "Highest: you manage people and process"],
  ["How you pay", "Per project or retainer", "Hourly or fixed price, often through a marketplace", "Ongoing salary and overhead, busy or not"],
  ["Long-term ownership of knowledge", "Sits outside your company unless documented", "Sits with one person unless documented", "Stays inside your company"],
];

export default function ComparisonPage() {
  return <BlogShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <article className="article-page">
      <header className="article-hero"><div className="container">
        <Link className="article-back caption-1" href="/blog">All insights</Link>
        <div className="article-heading">
          <p className="caption-3">COMPARISON / HIRING</p>
          <h1>{title}</h1>
          <p className="article-deck">Three ways to get software built, and the honest case for each. Written by an agency, so we say where we are the wrong choice.</p>
          <div className="article-byline"><span>By No Antenna</span><span aria-hidden="true">·</span><time dateTime={published}>Published December 2, 2026</time><span aria-hidden="true">·</span><span>Facts last checked December 2, 2026</span></div>
        </div>
      </div></header>

      <div className="article-layout container">
        <aside className="article-aside" aria-label="Page sections">
          <span className="caption-3">ON THIS PAGE</span>
          <nav>
            <a href="#short-answer">The short answer</a>
            <a href="#side-by-side">Side by side</a>
            <a href="#freelancer">Freelancer</a>
            <a href="#in-house">In-house</a>
            <a href="#agency">Agency</a>
            <a href="#hybrid">The hybrid route</a>
            <a href="#costs">Costs to ask about</a>
            <a href="#questions">Questions to ask yourself</a>
            <a href="#faq">FAQ</a>
          </nav>
        </aside>

        <div className="article-body">
          <p className="article-disclosure"><strong>Our interest:</strong> No Antenna is a software agency in Dhaka, so we gain if you pick that route. We have tried to describe all three routes the way we would for a friend. Statements that are our own judgment are marked as such. Numbers are limited to ones we could check at the source, with the date.</p>

          <p className="article-lead">Most people choosing between an agency, a freelancer and an in-house team are really choosing how much risk to carry and how much of the managing to do themselves. The price matters, but it is usually the smaller part of the decision.</p>

          <h2 id="short-answer">The short answer</h2>
          <p>Our view: a freelancer suits a bounded task or a specialist gap. An in-house team suits software the business will depend on for years. An agency suits a defined product that needs several skills at once, when you do not have a technical team to manage the work. Many products use two of these in sequence, which is covered further down.</p>
          <p>If you are not sure which describes you, the questions near the end of this page are a quicker test than the table.</p>

          <h2 id="side-by-side">The three routes side by side</h2>
          <p>This table is our judgment, drawn from how each route works. It is not survey data, and any one freelancer, agency or team may be an exception.</p>
          <div className="compare-table-wrap" role="region" aria-label="Comparison of agency, freelancer and in-house routes" tabIndex={0}>
            <table className="compare-table">
              <caption>Agency, freelancer and in-house compared (our view, not measured data)</caption>
              <thead><tr><th scope="col">What you are comparing</th><th scope="col">Agency</th><th scope="col">Freelancer</th><th scope="col">In-house team</th></tr></thead>
              <tbody>
                {rows.map(([label, a, f, i]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{f}</td><td>{i}</td></tr>)}
              </tbody>
            </table>
          </div>

          <h2 id="freelancer">When a freelancer is the right call</h2>
          <p>A freelancer is often the best choice for a task with clear edges: a landing page, a prototype, an integration, a fix to something that already exists, or one specialist skill your team lacks. You deal with the person doing the work, and for narrow jobs the cost is often lower.</p>
          <p>The weak point is dependence on one person. Illness, a larger client or a change of plans can stop progress, and the knowledge of how the system works may leave with them. A freelancer can build a large product, but then you become the project manager, the reviewer and the person who notices when quality slips. Ask for the code in your own repository and for written notes as you go.</p>

          <h2 id="in-house">When an in-house team is the right call</h2>
          <p>If the software is the business, or the roadmap will run for years, you want the knowledge to stay inside the company. An in-house team knows your customers, ships continuously and is available when something breaks at night. Nothing else matches that.</p>
          <p>The costs come in a different shape. Salaries and overhead continue whether the team is busy or not, hiring takes time, and you need someone able to lead engineers and judge their work. Ending a permanent role also carries obligations: in Bangladesh, the Bangladesh Labour Act, 2006 sets rules on notice and compensation, and they depend on the worker category and the current text of the Act. Take local legal advice before you plan headcount around them.</p>

          <h2 id="agency">When an agency is the right call</h2>
          <p>An agency fits a defined product that needs design, development and testing together, where you have no technical team to manage the work and a launch date that matters. You get a team that already works together, and a project manager is part of the service.</p>
          <p>One example from our own work: <Link href="/work/athlo-club">Athlo Club</Link>, our sports platform, went from start to a first version as a web app plus Android and iOS apps in 15 days. That was our own product and a clear scope, so treat it as an illustration of how we work and not as a promise for your project.</p>
          <p>An agency is a poor fit for very small jobs where the overhead of a team is not worth it, and for companies that want to make every engineering decision themselves each day. The knowledge also lives with the agency unless you insist on documentation and handover, so write that into the contract.</p>

          <h2 id="hybrid">The hybrid route most products end up taking</h2>
          <p>A common pattern is to have an agency or a freelancer build version one, then hire one or two in-house engineers to own the product after launch. It lets you learn whether the product works before you commit to permanent salaries, and it still leaves you with your own people in the end.</p>
          <p>For this to work, set it up on day one. Keep the code repository, cloud hosting and app store accounts in your own name. Ask for documentation of how the system is built and run. Agree a handover period so the new hire has someone to ask.</p>

          <h2 id="costs">Costs to ask about before you commit</h2>
          <p><strong>Marketplace fees.</strong> Many freelancers are found through platforms that charge fees. As one example, Upwork states that its freelancer service fee ranges from 0% to 15% per contract, and that the exact fee is shown before a proposal or offer (<a href="https://support.upwork.com/hc/en-us/articles/211062538-Learn-about-the-Freelancer-Service-Fee" target="_blank" rel="noopener noreferrer">Upwork Support</a>, checked December 2, 2026). Clients pay platform fees too, which vary by plan, so check the current rates on the platform you intend to use.</p>
          <p><strong>Scope and what is included.</strong> Ask every option for a written scope and a total. Check whether design, testing, project management, hosting set-up and a support period are in the price or extra.</p>
          <p><strong>Employment obligations.</strong> If you hire, include notice and compensation obligations in your plan, as described above.</p>
          <p><strong>Our own pricing, for reference.</strong> Our <Link href="/web-and-mobile-app-development">web and mobile app projects</Link> typically run from $500 to $3,000 for a focused first version, and from $3,001 to $10,000 for a fuller product, with the same pricing for clients in Bangladesh and abroad. We are giving this so you can compare like with like, not to claim it is lower than the other routes. We have no market data that would let us say so.</p>

          <h2 id="questions">Five questions to ask yourself</h2>
          <div className="article-point"><span>01</span><div><h3>Is the work one task or a continuing product?</h3><p>One task points to a freelancer. A product that will keep changing for years points to in-house, or to an agency followed by in-house.</p></div></div>
          <div className="article-point"><span>02</span><div><h3>Who will manage the work day to day?</h3><p>If the answer is nobody with technical judgment, favor a route that includes project management. If you can do it, a freelancer or your own team becomes more realistic.</p></div></div>
          <div className="article-point"><span>03</span><div><h3>How many skills does the first version need?</h3><p>One or two skills suit a freelancer. Design, development, mobile and testing together suit a team.</p></div></div>
          <div className="article-point"><span>04</span><div><h3>What happens if the person doing the work disappears?</h3><p>If the project could not survive that, avoid depending on one person, or insist on documentation and your own accounts from day one.</p></div></div>
          <div className="article-point"><span>05</span><div><h3>Do you know yet whether demand exists?</h3><p>If not, avoid fixed salaries. Build the first version through a route you can stop, and hire once the product has proved itself.</p></div></div>

          <p>If you decide an agency is the right route, our checklist on <Link href="/blog/how-to-choose-a-custom-software-development-partner">how to choose a custom software development partner</Link> shows how to shortlist, score and test the teams you speak to.</p>

          <h2 id="faq">Frequently asked questions</h2>
          {faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}

          <div className="article-cta">
            <p className="caption-3">NEXT STEP</p>
            <h2>Not sure which route fits?</h2>
            <p>Describe the product and where you are with it. If an agency is the wrong choice, we will say so.</p>
            <Link className="primary-button button-md" href="/#discussion">Book a strategic discussion</Link>
          </div>
          <p className="article-signoff">No Antenna. Software built for what comes next.</p>
          <Link className="article-return text-link button-md" href="/blog">Back to all insights</Link>
        </div>
      </div>
    </article>
  </BlogShell>;
}
