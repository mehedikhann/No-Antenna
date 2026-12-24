import type { Metadata } from "next";
import Link from "next/link";
import ServicePage, { serviceMetadata, type ServicePageProps } from "../service-page";

const path = "/custom-software-development";
const title = "Custom Software Development Company in Bangladesh | No Antenna";
const description = "No Antenna builds custom software for businesses in Bangladesh and abroad: internal platforms, business tools and integrations. Start with a discussion.";

export const metadata: Metadata = {
  ...serviceMetadata({ path, title, description }),
  keywords: [
    "custom software development company Bangladesh",
    "bespoke software development Bangladesh",
    "custom software development Dhaka",
    "custom software development services for startups",
    "offshore custom software development",
  ],
};

const faqs: [string, string][] = [
  ["What is custom software development?", "It means building software around how your business actually works, instead of adapting your work to a ready-made tool. Typical examples are internal platforms, business tools, customer portals and integrations between the systems you already use."],
  ["Do I need a complete specification before I contact you?", "No. A clear business problem or product idea is enough to begin. We use the first discussion to understand the goal, the users, the scope and the immediate decisions."],
  ["How much does custom software cost?", "It depends on the scope. Projects we scope as web or mobile apps typically run from $500 to $10,000 USD, with the same pricing for clients in Bangladesh and abroad. Larger systems are priced after we understand them, and we will tell you if your project falls outside those tiers."],
  ["Can you improve or extend software we already have?", "Yes. Tell us what is working, what is blocking progress and what you want to change. We can discuss whether a focused improvement or a broader rebuild makes more sense."],
  ["Do you work with clients outside Bangladesh?", "Yes. We work with businesses in Bangladesh and in international markets. We are based in Dhaka (GMT+6) and can agree a communication rhythm that suits your time zone."],
];

const props: ServicePageProps = {
  path,
  title,
  description,
  eyebrow: "CUSTOM SOFTWARE DEVELOPMENT",
  h1: "Custom Software Development Company in Dhaka, Bangladesh",
  deck: "Purpose-built systems shaped around your operations, workflows and growth plans, for businesses in Bangladesh and abroad.",
  serviceName: "Custom software development",
  serviceType: "Custom software development",
  formService: "custom-software",
  updated: "2026-12-02",
  updatedLabel: "December 2, 2026",
  faqs,
  ctaHeading: "Have a system in mind, or a problem to solve?",
  ctaText: "Tell us what you want to build or improve and when you are free to talk. We confirm the time by email.",
  sections: [
    { id: "what-we-build", nav: "What we build", heading: "What we build", content: <>
      <p>No Antenna is a software development company in Dhaka. For custom software we build internal platforms, business tools and integrations: systems made for one organisation&apos;s way of working, not for a general market.</p>
      <p>Most projects begin with a business problem and not a feature list. A team is losing hours to manual steps, several tools do not talk to each other, or a growing process has outgrown a spreadsheet. We help you decide what to build first and then build it.</p>
    </> },
    { id: "when-it-fits", nav: "When it fits", heading: "When custom software makes sense", content: <>
      <p><strong>It tends to fit</strong> when your process is specific to your business, when off-the-shelf tools force workarounds, when several systems need to share data, or when you want to own and control the system you depend on.</p>
      <p><strong>It may not fit</strong> when a standard tool already does the job well, or when the need is a marketing website, which is a different and smaller piece of work. We would rather say so in the first conversation than sell you more than you need.</p>
      <p>Not sure whether to hire an agency, a freelancer or your own engineers? Our <Link href="/compare/software-agency-vs-freelancer-vs-in-house">comparison of the three routes</Link> sets out the trade-offs, including where an agency is the wrong choice. If you are weighing a ready-made product, read <Link href="/blog/custom-software-vs-off-the-shelf-how-to-decide">custom software vs off-the-shelf: how to decide</Link>.</p>
    </> },
    { id: "prepare", nav: "What to prepare", heading: "What helps us in the first conversation", content: <>
      <p>You do not need a specification. These five things are enough:</p>
      <ul>
        <li>The problem or outcome, in plain words.</li>
        <li>Who will use the system, and roughly how many people.</li>
        <li>Which existing tools or systems it must connect to.</li>
        <li>Your target date, if there is one.</li>
        <li>Who makes decisions on your side.</li>
      </ul>
    </> },
    { id: "how-we-work", nav: "How we work", heading: "How an engagement starts", content: <>
      <div className="article-point"><span>01</span><div><h3>A discussion</h3><p>We review your objectives, users and scope, and the decisions that cannot wait.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>A proposal with commercial terms</h3><p>Once the scope is understood we send a proposal, so the number you receive is based on your project and not on a generic price list.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Agreeing how the work is delivered</h3><p>Before work starts we talk through how it is delivered, reviewed and handed over, so both sides know what to expect.</p></div></div>
    </> },
    { id: "technology", nav: "Technology", heading: "Technology and proof of work", content: <>
      <p>For web work we can consider React, Next.js and TypeScript. For mobile work we can consider Flutter, React Native, Swift and Kotlin. The choice depends on the goals and scope of each project, not on a fixed stack.</p>
      <p>An example from our own product work is <Link href="/work/athlo-club">Athlo Club</Link>, a sports platform for players and venues, built by No Antenna as a web app with Android and iOS apps. Our <Link href="/web-and-mobile-app-development">web and mobile app pricing</Link> is published, with typical projects from $500 to $10,000 USD.</p>
    </> },
    { id: "related", nav: "Related services", heading: "Related services", content: <>
      <p>Building a subscription product? See <Link href="/saas-development">SaaS product development</Link>. Need extra engineers on a team you already run? See <Link href="/staff-augmentation">staff augmentation</Link>. Still shortlisting vendors? Use our checklist on <Link href="/blog/how-to-choose-a-custom-software-development-partner">how to choose a custom software development partner</Link>.</p>
    </> },
  ],
};

export default function Page() {
  return <ServicePage {...props} />;
}
