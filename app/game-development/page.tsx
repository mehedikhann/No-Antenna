import type { Metadata } from "next";
import Link from "next/link";
import ServicePage, { serviceMetadata, type ServicePageProps } from "../service-page";

const path = "/game-development";
const title = "Game Development Company in Bangladesh | No Antenna";
const description = "No Antenna develops games from concept to prototype to production, shaped around engaging mechanics, clear design and the people who play them. Based in Dhaka, Bangladesh.";

export const metadata: Metadata = {
  ...serviceMetadata({ path, title, description }),
  keywords: [
    "game development company Bangladesh",
    "game development studio Dhaka",
    "Bangladeshi game development company",
    "game development outsourcing",
    "Unity game development company",
  ],
};

const faqs: [string, string][] = [
  ["What does a game development company do?", "It takes a game from an idea to a working product: shaping the concept, designing the mechanics and look, building a playable prototype and producing the finished game. We work across all three stages: concepts, prototypes and production."],
  ["Which game engines and tools do you use?", "We can consider Unity, Unreal Engine, Blender, Autodesk Maya, Autodesk 3ds Max and Adobe Creative Cloud, depending on the game. The choice depends on the goals, platform and scope of each project."],
  ["I only have an idea. Can I still start?", "Yes. A concept is enough. We use the first discussion to understand the game, the players and the platform, and to decide whether a prototype is the right first step."],
  ["How much does it cost to develop a game?", "It depends heavily on the genre, platforms, amount of art and length of the game. We price a game after a discussion, and a prototype is often a sensible way to limit risk before committing to full production. Our published tiers ($500 to $10,000 USD) are for web and mobile app projects, so they are not a quote for a game."],
  ["Can you build a prototype before full production?", "Yes. Prototypes are one of the three stages we offer. A playable prototype lets you test the core mechanic before investing in the full game."],
  ["Do you work with clients outside Bangladesh?", "Yes. We work with businesses and creators in Bangladesh and in international markets, from Dhaka (GMT+6), and agree a communication rhythm that suits your time zone."],
];

const props: ServicePageProps = {
  path,
  title,
  description,
  eyebrow: "GAME DEVELOPMENT",
  h1: "Game Development Company in Dhaka, Bangladesh",
  deck: "Interactive games shaped around engaging mechanics, clear design, and the people who play them.",
  serviceName: "Game development",
  serviceType: "Game development",
  formService: "game",
  updated: "2026-12-02",
  updatedLabel: "December 2, 2026",
  faqs,
  ctaHeading: "Have a game idea you want to test?",
  ctaText: "Tell us about the game, the players and the platform. We will help you decide what to build first.",
  sections: [
    { id: "what-we-do", nav: "What we do", heading: "What we do", content: <>
      <p>No Antenna is a software development company in Dhaka. For games we work in three stages: concepts, prototypes and production.</p>
      <p>Most games should be tested before they are built in full. A concept shows what the game could be. A prototype shows whether the core mechanic is fun. Production builds the finished game. You can start at any stage and stop after any stage.</p>
    </> },
    { id: "stages", nav: "The three stages", heading: "The three stages", content: <>
      <div className="article-point"><span>01</span><div><h3>Concept</h3><p>Shaping the idea: who the players are, what they do, and what makes the game worth playing.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>Prototype</h3><p>A playable version of the core mechanic, built to test the idea before the larger investment.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Production</h3><p>Building the finished game, with clear design and mechanics shaped around the people who will play it.</p></div></div>
    </> },
    { id: "when-it-fits", nav: "When it fits", heading: "Who this is for", content: <>
      <p><strong>It tends to fit</strong> creators and companies with a game idea who need a team to build it, brands that want an interactive experience, and teams that need a prototype to test an idea or show to others.</p>
      <p><strong>It may not fit</strong> a project that needs a very large studio headcount from day one. If your scope is that large, tell us early and we will say whether we can take it on.</p>
    </> },
    { id: "prepare", nav: "What to prepare", heading: "What helps us in the first conversation", content: <>
      <ul>
        <li>The game idea in a few sentences, and the kind of players you have in mind.</li>
        <li>The platform: mobile, PC, web or console.</li>
        <li>Games that feel close to what you want, and what you like about them.</li>
        <li>Which stage you want to start at.</li>
        <li>Your target date, and who makes decisions on your side.</li>
      </ul>
    </> },
    { id: "how-we-work", nav: "How we work", heading: "How an engagement starts", content: <>
      <div className="article-point"><span>01</span><div><h3>A discussion</h3><p>We review the idea, the players, the platform and the stage you want to start at.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>A proposal with commercial terms</h3><p>We send a proposal once the scope is understood, so the price is based on your game.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Agreeing how the work is delivered</h3><p>Before work starts we talk through how it is built, reviewed and handed over.</p></div></div>
    </> },
    { id: "technology", nav: "Tools", heading: "Tools we can consider", content: <>
      <p>Unity, Unreal Engine, Blender, Autodesk Maya, Autodesk 3ds Max and Adobe Creative Cloud. We choose tools for the game, its platform and its scope, not the other way round.</p>
    </> },
    { id: "related", nav: "Related services", heading: "Related services", content: <>
      <p>Need motion for a trailer or promotion? See <Link href="/animated-content-development">animated content development</Link>. Need a website for the game? See <Link href="/premium-website-development">premium website development</Link>. Need a companion app? See <Link href="/web-and-mobile-app-development">web and mobile app development</Link>.</p>
    </> },
  ],
};

export default function Page() {
  return <ServicePage {...props} />;
}
