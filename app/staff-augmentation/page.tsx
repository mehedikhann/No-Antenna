import type { Metadata } from "next";
import Link from "next/link";
import ServicePage, { serviceMetadata, type ServicePageProps } from "../service-page";

const path = "/staff-augmentation";
const title = "IT Staff Augmentation in Bangladesh | No Antenna";
const description = "IT staff augmentation from Dhaka, Bangladesh. Add a Forward Deployed Engineer, Full Stack Engineer, UI/UX designer or Web & Mobile App Developer to your team.";

export const metadata: Metadata = {
  ...serviceMetadata({ path, title, description }),
  keywords: [
    "staff augmentation Bangladesh",
    "IT staff augmentation",
    "software developer staff augmentation",
    "staff augmentation services",
    "hire software developers Bangladesh",
    "IT staff augmentation Dhaka",
    "technology staff augmentation",
    "workforce augmentation",
    "talent augmentation",
    "augment your software team",
  ],
};

const faqs: [string, string][] = [
  ["What is staff augmentation?", "It is adding outside specialists to your own team for a period of time. They work on your product and take direction from your people, while the provider that supplied them remains their employer."],
  ["What types of roles can be filled through IT staff augmentation?", "With No Antenna, four: Forward Deployed Engineer, Full Stack Engineer, UI/UX designer and Web & Mobile App Developer. Each is added to your team and takes direction from you. If you need a role that is not on this list, ask and we will tell you plainly whether we can help."],
  ["Is workforce augmentation or talent augmentation the same thing?", "Yes. Staff augmentation is also called IT staff augmentation, technology staff augmentation, workforce augmentation or talent augmentation. In each case you add outside specialists to a team you run, instead of handing a whole project to a provider."],
  ["Can augmented engineers work with an agile team?", "They work inside your team and follow how you work. If you run sprints, planning and reviews, they take part in them. We agree the communication rhythm with you at the start, and write it down along with the roles and the length of the engagement."],
  ["Which roles can I add to my team?", "We offer four roles: Forward Deployed Engineer, Full Stack Engineer, UI/UX designer and Web & Mobile App Developer. Tell us which one you need, the skills that matter for your product and how long you expect to need them."],
  ["How do I start a staff augmentation engagement with No Antenna?", "Tell us the roles you need, the skills, when you want to start and how long you expect to need them. We talk through the details with you before anything is agreed."],
  ["What does staff augmentation cost?", "Staff augmentation is custom priced. The rate depends on the role and how long you need it, so we quote after a discussion and put the commercial terms in writing before anything starts."],
  ["Who directs the work?", "You do. In staff augmentation you stay in charge of priorities and the result, and the people we supply work inside your team. If you want a provider to take responsibility for a finished product instead, a project engagement or a dedicated team may suit you better."],
  ["What should the contract cover?", "At minimum: who owns the code and other work, how replacement works, notice and handover when the engagement ends, and access to your systems. Our guide lists the questions to ask any provider, including us."],
  ["Can we work across time zones?", "Yes. We are based in Dhaka (GMT+6) and open every day from 9:00 AM to 7:00 PM. We agree the overlap hours and meeting rhythm with you at the start."],
];

const props: ServicePageProps = {
  path,
  title,
  description,
  eyebrow: "STAFF AUGMENTATION",
  h1: "IT Staff Augmentation in Dhaka, Bangladesh",
  deck: "Add software specialists when you need extra capacity or expertise, with a clear role and delivery rhythm.",
  serviceName: "Staff augmentation",
  serviceType: "Staff augmentation",
  formService: "staff-augmentation",
  updated: "2026-12-09",
  updatedLabel: "December 9, 2026",
  faqs,
  ctaHeading: "Thinking about adding people to your team?",
  ctaText: "Tell us the roles, the skills and how long you expect to need them. If another model would suit you better, we will say so.",
  sections: [
    { id: "what-we-offer", nav: "What we offer", heading: "What we offer", content: <>
      <p>No Antenna is a software company in Dhaka that offers staff augmentation: dedicated talent, flexible capacity and integration into your team. You bring a clear need, such as a deadline, a missing skill or a project that has grown, and we help you add people to meet it. If you want to augment your staff with software engineers or a designer, this is the arrangement.</p>
      <p>This is an arrangement where you direct the work. If you would rather hand over a whole product, our <Link href="/custom-software-development">custom software</Link> and <Link href="/saas-development">SaaS</Link> work is organised differently.</p>
    </> },
    { id: "other-names", nav: "Other names", heading: "Staff augmentation, workforce augmentation and talent augmentation", content: <>
      <p>You may see this model called IT staff augmentation, technology staff augmentation, workforce augmentation, talent augmentation or team augmentation. The idea is the same in every case: you add specialists to a team you already run, for as long as you need them.</p>
      <p>It differs from outsourcing, where a provider takes responsibility for a defined piece of work. For the full comparison see <Link href="/blog/what-is-staff-augmentation-guide-for-software-teams">What Is Staff Augmentation?</Link></p>
    </> },
    { id: "roles", nav: "Roles", heading: "Roles you can add", content: <>
      <p>We currently offer four roles. Each is added to your team and takes direction from you.</p>
      <div className="article-point"><span>01</span><div><h3>Forward Deployed Engineer (FDE)</h3><p>A technical professional who works directly with you to design, develop, integrate and deploy software that solves a real business problem. An FDE sits between software engineering, solution architecture, client engagement and delivery. Typical work includes:</p><ul><li>Analysing your business challenges, workflows and technical requirements.</li><li>Designing scalable solutions that fit your needs.</li><li>Writing production-ready code, building APIs and customising applications.</li><li>Connecting new software to existing ERP, CRM, database and third-party systems.</li><li>Deploying into your environment, in the cloud or on-premises.</li><li>Working with your stakeholders, technical teams and decision-makers.</li><li>Troubleshooting and improving performance.</li><li>Passing customer requirements and implementation lessons back to your product engineers.</li></ul></div></div>
      <div className="article-point"><span>02</span><div><h3>Full Stack Engineer</h3><p>Front-end and back-end development on your product.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>UI/UX designer</h3><p>Interface and experience design for web and mobile products.</p></div></div>
      <div className="article-point"><span>04</span><div><h3>Web &amp; Mobile App Developer</h3><p>Building and maintaining web and mobile apps.</p></div></div>
      <p>Need a role that is not listed? Ask. We will tell you plainly whether we can help.</p>
    </> },
    { id: "is-it-right", nav: "Is it right for you", heading: "When it fits, and when it does not", content: <>
      <p><strong>It tends to fit</strong> when you already have a team and someone who can lead it, the roadmap is clear, and you need extra hands or a specific skill for a period.</p>
      <p><strong>It may not fit</strong> when nobody on your side can direct engineers, or when the need is small enough for a single freelancer. Our guide, <Link href="/blog/what-is-staff-augmentation-guide-for-software-teams">What Is Staff Augmentation?</Link>, goes through how the model works, how it differs from outsourcing and hiring, and the risks to plan for. For the wider choice, see <Link href="/compare/software-agency-vs-freelancer-vs-in-house">agency vs freelancer vs in-house</Link>.</p>
    </> },
    { id: "what-to-tell-us", nav: "What to tell us", heading: "What to tell us", content: <>
      <ul>
        <li>Which of the four roles you need, and the skills that matter for your product.</li>
        <li>The work they will start with.</li>
        <li>When you want to begin, and how long you expect to need them.</li>
        <li>The tools your team uses.</li>
        <li>The time zone overlap you need.</li>
        <li>Who will direct the work day to day.</li>
      </ul>
    </> },
    { id: "agree-first", nav: "What to agree first", heading: "What to agree before an engagement starts", content: <>
      <p>These points apply to any provider. Ask us about each one, and expect clear answers in writing.</p>
      <div className="article-point"><span>01</span><div><h3>Who owns the work</h3><p>A written assignment of code, designs and documentation to your company.</p></div></div>
      <div className="article-point"><span>02</span><div><h3>Replacement and turnover</h3><p>What happens if someone leaves or the fit is wrong, and who bears the cost of the overlap.</p></div></div>
      <div className="article-point"><span>03</span><div><h3>Ending the engagement</h3><p>Notice, handover, and what is returned or deleted, including access to your systems.</p></div></div>
      <p>Contract wording should be reviewed by a qualified lawyer for your jurisdiction.</p>
    </> },
    { id: "time-zones", nav: "Working with Dhaka", heading: "Working with a team in Dhaka", content: <>
      <p>Bangladesh Standard Time is GMT+6. How much working overlap you get depends on where you are, so we settle it at the start and write the hours into the plan. Our hours are 9:00 AM to 7:00 PM GMT+6, every day.</p>
      <p>Staff augmentation is custom priced, and commercial terms are agreed per engagement. They are separate from our <Link href="/web-and-mobile-app-development">web and mobile app pricing</Link>, which covers app projects.</p>
    </> },
  ],
};

export default function Page() {
  return <ServicePage {...props} />;
}
