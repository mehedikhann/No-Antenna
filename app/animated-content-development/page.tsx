import type { Metadata } from "next";
import Link from "next/link";
import ServicePage, { serviceMetadata, type ServicePageProps } from "../service-page";

const path = "/animated-content-development";
const title = "Animated Content and Explainer Video Company in Bangladesh | No Antenna";
const description = "No Antenna produces animated explainers, brand motion and digital content that explain products, tell stories and bring ideas to life. Based in Dhaka, Bangladesh.";

export const metadata: Metadata = {
  ...serviceMetadata({ path, title, description }),
  keywords: [
    "animation studio Bangladesh",
    "animation company in Bangladesh",
    "explainer video company Bangladesh",
    "animated explainer video production",
    "brand motion graphics",
  ],
};

const faqs: [string, string][] = [
  ["What is animated content?", "It is motion-based material made to communicate: explainer videos that clarify a product, brand motion that gives an identity movement, and digital content for websites and social channels."],
  ["What kinds of animation do you make?", "Explainers, brand motion and digital content. If you are not sure which fits your goal, describe what you need people to understand or feel and we will help you choose."],
  ["Which tools do you use?", "We can consider Blender, Autodesk Maya, Autodesk 3ds Max, Rive and Adobe Creative Cloud, depending on the project. The choice depends on the style, the goal and where the animation will be shown."],
  ["Do I need a script before I contact you?", "No. A clear goal is enough: what the animation should explain, who it is for and where it will be shown. We use the first discussion to shape the story."],
  ["How much does an animation cost?", "It depends on the length, the style and the amount of custom artwork. We price animated content after a discussion. Our published tiers ($500 to $10,000 USD) are for web and mobile app projects, so they are not a quote for animation."],
  ["Do you work with clients outside Bangladesh?", "Yes. We work with businesses in Bangladesh and in international markets, from Dhaka (GMT+6), and agree a communication rhythm that suits your time zone."],
];

const props: ServicePageProps = {
  path,
  title,
  description,
  eyebrow: "ANIMATED CONTENT DEVELOPMENT",
  h1: "Animated Content and Explainer Video Company in Dhaka, Bangladesh",
  deck: "Animated content that explains products, tells stories, and brings ideas to life.",
  serviceName: "Animated content development",
  serviceType: "Animation and motion graphics production",
  formService: "animation",
  updated: "2026-12-02",
  updatedLabel: "December 2, 2026",
  faqs,
  ctaHeading: "Have something you need people to understand?",
  ctaText: "Tell us the idea, the audience and where the animation will be shown. We will help shape the story.",
  sections: [
    { id: "what-we-make", nav: "What we make", heading: "What we make", content: <>
      <p>No Antenna is a software development company in Dhaka. For animation we make three kinds of content: explainers, brand motion and digital content.</p>
      <div className="article-point"><span>01</span><div><h3>Explainers</h3><p>Short animated pieces that make a product, service or process easy to understand.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>Brand motion</h3><p>Movement for a brand identity: logo animation, transitions and motion that carry across your channels.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Digital content</h3><p>Animated material made for websites, social channels and product experiences.</p></div></div>
    </> },
    { id: "when-it-fits", nav: "When it fits", heading: "When animation is the right choice", content: <>
      <p><strong>It tends to fit</strong> when an idea is hard to explain with words or photographs, when a product is abstract, or when you want a consistent visual identity in motion.</p>
      <p><strong>It may not fit</strong> when you need live-action filming, which is a different kind of production. Tell us what you need and we will say plainly whether we can help.</p>
    </> },
    { id: "prepare", nav: "What to prepare", heading: "What helps us in the first conversation", content: <>
      <ul>
        <li>What the animation must make people understand, feel or do.</li>
        <li>Who the audience is.</li>
        <li>Where it will be shown: website, social media, presentations, product.</li>
        <li>Examples of animation you like, and why.</li>
        <li>Your target date, and any brand guidelines you already have.</li>
      </ul>
      <p>You do not need a finished script.</p>
    </> },
    { id: "how-we-work", nav: "How we work", heading: "How an engagement starts", content: <>
      <div className="article-point"><span>01</span><div><h3>A discussion</h3><p>We review the goal, the audience, the style you have in mind and where the content will be used.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>A proposal with commercial terms</h3><p>We send a proposal once the scope is understood, so the price is based on your project.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Agreeing how the work is delivered</h3><p>Before work starts we talk through how it is reviewed, revised and handed over.</p></div></div>
    </> },
    { id: "technology", nav: "Tools", heading: "Tools we can consider", content: <>
      <p>Blender, Autodesk Maya, Autodesk 3ds Max, Rive and Adobe Creative Cloud. We choose tools for the style and the use, not the other way round.</p>
    </> },
    { id: "related", nav: "Related services", heading: "Related services", content: <>
      <p>Need a home for the content? See <Link href="/premium-website-development">premium website development</Link>. Building an interactive experience instead? See <Link href="/game-development">game development</Link>.</p>
    </> },
  ],
};

export default function Page() {
  return <ServicePage {...props} />;
}
