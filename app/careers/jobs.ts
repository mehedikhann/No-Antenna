// Single source of truth for open roles. Edit here to change the careers index, the job pages,
// the JobPosting structured data, the sitemap entries and the deadline.

export const siteUrl = "https://www.noantenna.com";
export const applyEmail = "contact@noantenna.com";

// Applications close at the end of this day, Dhaka time.
export const deadlineDate = "2027-02-28";
export const deadlineValidThrough = "2027-02-28T23:59:59+06:00";
export const deadlineLabel = "February 28, 2027";
export const postedDate = "2026-12-28";
export const postedLabel = "December 28, 2026";

export type Job = {
  slug: string;
  title: string;
  mode: "Remote" | "Hybrid, Dhaka";
  remote: boolean;
  applicantCountry?: string; // remote roles: where applicants must be based (used in visible text and JobPosting markup)
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  deck: string;
  summary: string; // short text used on the index page
  about: string[];
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  schemaDescription: string; // plain-text version of the role for JobPosting markup
};

export const jobs: Job[] = [
  {
    slug: "forward-deployed-engineer",
    title: "Forward Deployed Engineer",
    mode: "Remote",
    remote: true,
    applicantCountry: "Bangladesh",
    metaTitle: "Forward Deployed Engineer (Remote) Job | No Antenna",
    metaDescription: "Forward Deployed Engineer job at No Antenna, Dhaka. Remote role building software with clients, from discovery to launch. Apply by Feb 28, 2027.",
    keywords: [
      "Forward Deployed Engineer job",
      "Forward Deployed Engineer Bangladesh",
      "remote software engineer job Bangladesh",
      "remote full stack developer job",
      "No Antenna careers",
      "software engineer jobs Dhaka",
    ],
    deck: "A remote engineering role for someone who likes working close to the client: understand the problem, build the software, and see it through to launch.",
    summary: "Work with clients to turn a business problem into working software, from discovery through launch.",
    about: [
      "A Forward Deployed Engineer at No Antenna builds software and works directly with the people it is for. You will take a client's problem, help shape what should be built, and ship it, rather than only receiving finished tickets.",
      "Every project at No Antenna starts with discovery: we look at the business problem, the users and the outcome before we decide what to build. As a Forward Deployed Engineer you are part of that conversation and part of the delivery.",
    ],
    responsibilities: [
      "Understand each client's business problem, users and constraints before building anything.",
      "Design, build and ship features for web and mobile applications, from first prototype to production.",
      "Connect new software with the systems and data a client already uses.",
      "Explain progress, risks and trade-offs clearly to clients and to the No Antenna team.",
      "Test, deploy and support what you build, and fix problems after launch.",
      "Write short, clear documentation and handover notes.",
    ],
    requirements: [
      "Hands-on experience building and shipping web or mobile applications.",
      "Solid skills in a modern stack. We use React, Flutter and Supabase on our own products, and similar experience is welcome.",
      "Comfortable working directly with clients and non-technical people.",
      "Clear written and spoken English.",
      "Able to work independently in a remote role and keep in regular contact with the team during agreed hours.",
      "Links to work you have built, such as GitHub, a portfolio or live products.",
    ],
    niceToHave: [
      "Experience with APIs, integrations and databases such as Supabase or PostgreSQL.",
      "Experience taking part in product discovery or scoping.",
      "Experience publishing mobile apps to the Android and iOS stores.",
    ],
    schemaDescription: "No Antenna is hiring a remote Forward Deployed Engineer. You will work with clients to understand their business problem, build and ship web and mobile software from first prototype to production, connect it to the systems the client already uses, communicate progress and risks clearly, and support what you build after launch. Requirements: hands-on experience building and shipping web or mobile applications; solid skills in a modern stack (No Antenna uses React, Flutter and Supabase); comfortable working directly with clients; clear written and spoken English; able to work independently and stay in regular contact with the team during agreed hours; links to your work. Nice to have: APIs, integrations and databases experience, product discovery experience, and publishing mobile apps to app stores.",
  },
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    mode: "Hybrid, Dhaka",
    remote: false,
    metaTitle: "Business Development Executive Job in Dhaka | No Antenna",
    metaDescription: "Business Development Executive job at No Antenna, Dhaka. Hybrid role winning clients for software, apps and creative work. Apply by Feb 28, 2027.",
    keywords: [
      "Business Development Executive job Dhaka",
      "Business Development Executive Bangladesh",
      "IT business development job Dhaka",
      "software company sales job Dhaka",
      "hybrid job Dhaka",
      "No Antenna careers",
    ],
    deck: "A hybrid role in Dhaka for someone who can start a conversation with a business, find out what they really need, and carry it through to a signed proposal.",
    summary: "Find and win new clients for our software, app and creative services, from first contact to a signed proposal.",
    about: [
      "As Business Development Executive you are the first person a new client talks to. You find businesses that need software, apps, SaaS products, websites, games or animated content, work out what they actually need, and bring in the team to shape a proposal.",
      "No Antenna serves clients in Bangladesh and abroad. Our published pricing for web and mobile apps starts at $500 USD, and every project starts with discovery, so you will be selling a clear way of working rather than a vague promise.",
    ],
    responsibilities: [
      "Research and identify potential clients in Bangladesh and international markets.",
      "Reach out by email, LinkedIn and phone, and qualify leads.",
      "Hold first conversations to understand what a client needs, and book strategic discussions with our team.",
      "Prepare proposals together with the technical team and follow up until the client decides.",
      "Keep lead and pipeline records accurate and report progress regularly.",
      "Help keep our public profiles, case studies and client feedback up to date.",
    ],
    requirements: [
      "Experience in business development, sales or another client-facing role.",
      "Clear written and spoken English, for emails, proposals and calls with international clients.",
      "Able to explain technical services in plain language, and to listen for the real problem behind a request.",
      "Organised, with a habit of following up and keeping records in a CRM or spreadsheet.",
      "Able to work from our Dhaka office on in-office days, as part of a hybrid arrangement.",
    ],
    niceToHave: [
      "Experience selling software, IT services, web or mobile app development.",
      "Experience with LinkedIn outreach and international clients.",
      "A basic understanding of how software projects are scoped and delivered.",
    ],
    schemaDescription: "No Antenna is hiring a Business Development Executive for a hybrid role based in Dhaka, Bangladesh. You will research and identify potential clients in Bangladesh and abroad, reach out by email, LinkedIn and phone, hold first conversations to understand what a client needs, book strategic discussions with the team, prepare proposals together with the technical team, follow up until the client decides, and keep pipeline records accurate. Requirements: experience in business development, sales or another client-facing role; clear written and spoken English; able to explain technical services in plain language; organised with a habit of following up; able to work from the Dhaka office on in-office days. Nice to have: experience selling software or IT services, LinkedIn outreach and international clients experience, and a basic understanding of how software projects are scoped and delivered.",
  },
];
