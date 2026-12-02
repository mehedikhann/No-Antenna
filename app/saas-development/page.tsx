import type { Metadata } from "next";
import Link from "next/link";
import ServicePage, { serviceMetadata, type ServicePageProps } from "../service-page";

const path = "/saas-development";
const title = "SaaS Development Company in Bangladesh | No Antenna";
const description = "No Antenna helps founders turn a SaaS idea into a usable product: product planning, MVPs, subscription platforms and a clear path for iteration. Based in Dhaka, Bangladesh.";

export const metadata: Metadata = {
  ...serviceMetadata({ path, title, description }),
  keywords: [
    "SaaS development company Bangladesh",
    "SaaS product development company",
    "SaaS MVP development company",
    "custom SaaS development",
    "SaaS application development Dhaka",
  ],
};

const faqs: [string, string][] = [
  ["What is SaaS product development?", "It is the work of planning and building software that customers use online, usually on a subscription. It covers deciding what the first version should do, building it, and improving it based on how people use it."],
  ["What should the first version of a SaaS product include?", "Only the core loop that proves people want it, plus the few supporting pieces that loop cannot work without. Our guide to what to build first, and what to leave out, goes through this in detail."],
  ["How much does a SaaS product cost to build?", "It depends on the scope. Our published tiers ($500 to $10,000 USD) apply to web and mobile app projects. We price a SaaS product after we understand its scope, and we will tell you if it falls outside those tiers."],
  ["How long does it take to build a SaaS MVP?", "It depends on how much goes into the first version. We give a realistic estimate after the first discussion, based on your scope, not before."],
  ["Do I need a full specification or a designed prototype first?", "No. A clear idea of the problem and the people who have it is enough to start. We use the first discussion to shape the first version with you."],
  ["Do you work with founders outside Bangladesh?", "Yes. We work with businesses in Bangladesh and in international markets, and we can agree a communication rhythm that suits your time zone."],
];

const props: ServicePageProps = {
  path,
  title,
  description,
  eyebrow: "SAAS PRODUCT DEVELOPMENT",
  h1: "SaaS Product Development Company in Dhaka, Bangladesh",
  deck: "Turn a product idea into a usable platform, with a clear path for iteration once real users arrive.",
  serviceName: "SaaS product development",
  serviceType: "SaaS product development",
  formService: "saas",
  updated: "2026-12-02",
  updatedLabel: "December 2, 2026",
  faqs,
  ctaHeading: "Have a SaaS idea to test?",
  ctaText: "Describe the product and the people it is for. We will help you work out what the first version should be.",
  sections: [
    { id: "what-we-do", nav: "What we do", heading: "What SaaS development covers", content: <>
      <p>No Antenna is a software development company in Dhaka. For SaaS we work on three things: product planning, building a first version (an MVP), and subscription platforms that can grow after launch.</p>
      <p>In our view the first of these matters most, because a first version that tries to do too much is harder to build and harder to learn from. Deciding what to leave out is part of the work.</p>
    </> },
    { id: "who-for", nav: "Who it suits", heading: "Who this is for", content: <>
      <p><strong>It suits</strong> founders with a product idea who need it built, businesses that want to turn an internal tool into a product other companies can use, and teams that already have a product and want it rebuilt or extended.</p>
      <p><strong>It suits you less</strong> if you only need a landing page or a simple brochure site. That is a different piece of work, and a smaller one.</p>
    </> },
    { id: "first-version", nav: "The first version", heading: "How we think about the first version", content: <>
      <p>Our view: build the one loop that proves people want the product, add only what that loop needs, and expand from what users actually do. We set this out, with the reasoning, in <Link href="/blog/saas-mvp-development-what-to-build-first">SaaS MVP Development: What to Build First, and What to Leave Out</Link>.</p>
    </> },
    { id: "prepare", nav: "What to prepare", heading: "What helps us in the first conversation", content: <>
      <ul>
        <li>The problem, and who has it.</li>
        <li>How they solve it today.</li>
        <li>What you think the first version must do, and what can wait.</li>
        <li>Any date you are working towards, such as a launch or a funding conversation.</li>
        <li>Whether you want web, mobile, or both.</li>
      </ul>
      <p>You do not need a specification or designs. A clear problem is enough.</p>
    </> },
    { id: "how-we-work", nav: "How we work", heading: "How an engagement starts", content: <>
      <div className="article-point"><span>01</span><div><h3>A discussion</h3><p>We cover your objectives, users and scope, and decide together what the first version should include.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>A proposal with commercial terms</h3><p>We send a proposal once the scope is understood. Our <Link href="/web-and-mobile-app-development">published app pricing</Link> is $500 to $10,000 USD for web and mobile app projects, and we tell you early if a SaaS product sits outside it.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>A plan for iteration</h3><p>Before the build starts we agree how the first version will be delivered, and how you will decide what comes next.</p></div></div>
    </> },
    { id: "proof", nav: "Proof of work", heading: "Our own product work", content: <>
      <p>We build products ourselves, not only for clients. <Link href="/work/athlo-club">Athlo Club</Link> is a sports platform for players and venues, built by No Antenna as a web app with Android and iOS apps.</p>
      <p>For web work we can consider React, Next.js and TypeScript, and for mobile Flutter, React Native, Swift and Kotlin. The choice depends on your goals and scope.</p>
    </> },
    { id: "related", nav: "Related services", heading: "Related services", content: <>
      <p>Need a system built around your own operations? See <Link href="/custom-software-development">custom software development</Link>. Need engineers to join your team? See <Link href="/staff-augmentation">staff augmentation</Link>.</p>
    </> },
  ],
};

export default function Page() {
  return <ServicePage {...props} />;
}
