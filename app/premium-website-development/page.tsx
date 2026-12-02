import type { Metadata } from "next";
import Link from "next/link";
import ServicePage, { serviceMetadata, type ServicePageProps } from "../service-page";

const path = "/premium-website-development";
const title = "Premium Website Development Company in Bangladesh | No Antenna";
const description = "No Antenna designs and builds premium corporate sites, marketing sites and web experiences that explain your value and make the next step obvious. Based in Dhaka, Bangladesh.";

export const metadata: Metadata = {
  ...serviceMetadata({ path, title, description }),
  keywords: [
    "website development company Bangladesh",
    "website design and development company in Bangladesh",
    "corporate website development Bangladesh",
    "premium website design Dhaka",
    "custom website development company",
  ],
};

const faqs: [string, string][] = [
  ["What does premium website development mean?", "It means a site designed and built around your business: its message, its audience and the action you want visitors to take, instead of a stock template with your logo on it. Our focus is on sites that explain your value clearly and make the next step obvious."],
  ["What kinds of websites do you build?", "Corporate sites, marketing sites and web experiences. If you are not sure which of these you need, describe what the site must do and we will help you decide."],
  ["Do you build online stores?", "Our website work covers corporate sites, marketing sites and web experiences. If you need an online store, tell us what you want to sell and how, and we will say plainly whether we are the right fit."],
  ["How much does a website cost?", "It depends on the scope: the number of pages, the amount of custom design, and any features beyond content. We price a website after a discussion. Our published tiers ($500 to $10,000 USD) are for web and mobile app projects, so they are not a quote for a website."],
  ["Will the website work on phones?", "Yes. Our websites are built to be responsive, meaning they adapt to phones, tablets and desktops."],
  ["Do you work with companies outside Bangladesh?", "Yes. We work with businesses in Bangladesh and in international markets, from Dhaka (GMT+6), and agree a communication rhythm that suits your time zone."],
];

const props: ServicePageProps = {
  path,
  title,
  description,
  eyebrow: "PREMIUM WEBSITE DEVELOPMENT",
  h1: "Premium Website Development Company in Dhaka, Bangladesh",
  deck: "Distinctive, responsive websites that explain your value and make the next step obvious.",
  serviceName: "Premium website development",
  serviceType: "Website design and development",
  formService: "website",
  updated: "2026-12-02",
  updatedLabel: "December 2, 2026",
  faqs,
  ctaHeading: "Planning a new website or a rebuild?",
  ctaText: "Tell us what the site has to do for your business and when you are free to talk. We confirm the time by email.",
  sections: [
    { id: "what-we-build", nav: "What we build", heading: "What we build", content: <>
      <p>No Antenna is a software development company in Dhaka. For websites we build three kinds of work: corporate sites, marketing sites and web experiences.</p>
      <p>A website has one job to do for your business, whether that is explaining what you do, earning trust, or getting a visitor to contact you. We start from that job and design backwards, so every page has a reason to exist.</p>
    </> },
    { id: "when-it-fits", nav: "When it fits", heading: "When a premium website is worth it", content: <>
      <p><strong>It tends to fit</strong> when the website is a main way customers judge you, when you sell a service that needs explaining, or when your current site does not reflect the quality of your work.</p>
      <p><strong>It may not fit</strong> when you need a quick placeholder page, or an online store with a complex catalogue. Tell us which it is and we will say whether we are the right team, or whether a simpler route would serve you better.</p>
    </> },
    { id: "prepare", nav: "What to prepare", heading: "What helps us in the first conversation", content: <>
      <ul>
        <li>What the website must achieve for the business.</li>
        <li>Who the visitors are, and what they need to decide.</li>
        <li>Two or three websites you like, and why.</li>
        <li>Your current website, if there is one, and what is wrong with it.</li>
        <li>Your target launch date.</li>
      </ul>
      <p>You do not need finished copy or designs.</p>
    </> },
    { id: "how-we-work", nav: "How we work", heading: "How an engagement starts", content: <>
      <div className="article-point"><span>01</span><div><h3>A discussion</h3><p>We review your objectives, audience and scope, and the decisions that cannot wait.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>A proposal with commercial terms</h3><p>We send a proposal once the scope is understood, so the price is based on your site and not a generic package.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Agreeing how the work is delivered</h3><p>Before work starts we talk through how it is designed, reviewed and handed over, so both sides know what to expect.</p></div></div>
    </> },
    { id: "technology", nav: "Technology", heading: "Technology", content: <>
      <p>For websites we can consider React, Next.js, TypeScript and Tailwind CSS. The choice depends on the goals and scope of each project, not on a fixed stack.</p>
    </> },
    { id: "related", nav: "Related services", heading: "Related services", content: <>
      <p>Need an application behind the website? See <Link href="/custom-software-development">custom software development</Link> or our <Link href="/web-and-mobile-app-development">web and mobile app development</Link>. Building a subscription product? See <Link href="/saas-development">SaaS development</Link>. For motion and video, see <Link href="/animated-content-development">animated content</Link>.</p>
    </> },
  ],
};

export default function Page() {
  return <ServicePage {...props} />;
}
