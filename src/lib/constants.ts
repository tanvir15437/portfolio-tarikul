// All the text on the site lives here. Edit this file to change content.
// Items marked "PLACEHOLDER" are examples: replace them with your real info.
import type {
  AboutCard,
  Experience,
  Faq,
  NavLink,
  Project,
  Service,
  Testimonial,
} from "@/types";

export const SITE_NAME = "Tarikul Islam";
export const SITE_ROLE = "UI/UX & Product Designer";
export const CONTACT_EMAIL = "tarikulislamtanvir85@gmail.com";
export const WHATSAPP_URL = "https://wa.me/8801726512261"; // opens a WhatsApp chat
export const CV_URL = "/tarikul-islam-cv.pdf"; // file lives in public/
export const CURRENT_YEAR = 2026;

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Resume", href: "/#resume" },
  { label: "FAQ", href: "/#faq" },
];

// PLACEHOLDER: add your real profile links
export const SOCIAL_LINKS: NavLink[] = [
  { label: "Dribbble", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export const ABOUT = {
  headline:
    "I'm a Product Designer who combines UX research, product thinking, and AI to create clearer digital experiences.",
  description:
    "I enjoy understanding how people interact with products, identifying what makes an experience confusing, and turning those insights into simple, useful interfaces. My work spans research, UX strategy, UI design, and product development.",
  cards: [
    {
      title: "Research-led",
      description:
        "I use user research, competitor analysis, user journeys, and tools like Microsoft Clarity to understand real user behavior and make more informed design decisions.",
    },
    {
      title: "Product-focused",
      description:
        "From websites to SaaS products, I work across the full design process — from understanding the problem and structuring the experience to designing and refining the final product.",
    },
    {
      title: "AI-assisted",
      description:
        "I use AI as part of my design workflow to explore ideas faster, test different directions, and accelerate repetitive tasks — while keeping human-centered thinking at the core.",
    },
  ] satisfies AboutCard[],
};

// Case studies (full write-ups live on the Framer site)
export const PROJECTS: Project[] = [
  {
    title: "AdsFixter Website",
    role: "Product Designer",
    year: "2026",
    description:
      "Designing a unified digital experience for a company spanning software, SaaS, design, advertising, and marketing.",
    image: "/images/projects/adsfixter.png",
    href: "https://tarikul.framer.ai/work/adsfixter-website",
  },
  {
    title: "SiteBari",
    role: "UX Research + Product Designer",
    year: "2026",
    description:
      "A no-code site builder that lets merchants launch and run their own online store. I ran user research and competitive analysis, used Microsoft Clarity to find usability issues, and designed the store builder and dashboard.",
    image: "/images/projects/sitebari.png",
    href: "https://tarikul.framer.ai/work/site-bari",
  },
  {
    title: "SyncBari",
    role: "Product Designer",
    year: "2026",
    description:
      "One inbox for every channel. A multi-tenant agency CRM that brings conversations, leads, clients, projects, invoices and payments into one workspace. I designed the web app, onboarding and marketing website from scratch.",
    image: "/images/projects/syncbari.jpg",
    href: "https://tarikul.framer.ai/work/sync-bari",
  },
  {
    title: "MailBari",
    role: "UX Researcher + Product Designer",
    year: "2026",
    description:
      "A custom email platform for businesses. After a competitor analysis, I designed the full dashboard and the marketing website with a clean, modern interface.",
    image: "/images/projects/mailbari.jpg",
    href: "https://tarikul.framer.ai/work/mail-bari",
  },
];

export const DRIBBBLE_URL = "https://dribbble.com/tarik15437";

// Work samples come from Dribbble and the Framer case studies
export const SERVICES: Service[] = [
  {
    title: "Website Design",
    description:
      "Clear, responsive websites for companies, schools and brands. I structure the content around what visitors need and design every page to guide them to the next step.",
    shots: [
      {
        src: "/images/services/clyven.png",
        alt: "Clyven software company website",
        href: "https://dribbble.com/shots/27655506-Clyven-Software-Technology",
      },
      {
        src: "/images/services/school.png",
        alt: "School homepage concept",
        href: "https://dribbble.com/shots/26580691-School-Homepage-Concept",
      },
    ],
  },
  {
    title: "Mobile App Design",
    description:
      "iOS and Android app interfaces, from user flows and wireframes to polished screens, for food delivery, ride sharing and e-commerce products.",
    shots: [
      {
        src: "/images/services/hungerly.jpg",
        alt: "Hungerly food delivery app",
        href: "https://dribbble.com/shots/27846399-Hungerly-Made-for-Your-Hunger",
      },
      {
        src: "/images/services/choloride.png",
        alt: "CholoRide ride sharing app",
        href: "https://dribbble.com/shots/26976034-CholoRide-Ride-Sharing-App-UI",
      },
    ],
  },
  {
    title: "SaaS Website Design",
    description:
      "Marketing websites for SaaS products that explain the product quickly, build trust and turn visitors into sign-ups.",
    shots: [
      {
        src: "/images/services/teamora.jpg",
        alt: "Teamora agency CRM website",
        href: "https://dribbble.com/shots/27894697-Teamora-The-Agency-CRM",
      },
      {
        src: "/images/services/omnio-website.jpg",
        alt: "Omnio team communication platform website",
        href: "https://dribbble.com/shots/27871464-Omnio-Team-Communication-Platform-Website",
      },
    ],
  },
  {
    title: "SaaS Dashboard Design",
    description:
      "Dashboards and web apps that make complex data and workflows easy to use, backed by design systems and component libraries developers can build from.",
    shots: [
      {
        src: "/images/services/pulse.png",
        alt: "Pulse LMS admin dashboard",
        href: "https://dribbble.com/shots/27519699-Pulse-Modern-LMS-Admin-Dashboard-UI",
      },
      {
        src: "/images/services/omnio-inbox.png",
        alt: "Omnio unified inbox dashboard",
        href: "https://dribbble.com/shots/27758585-Omnio-One-inbox-Every-conversation",
      },
    ],
  },
  {
    title: "UX Research & Competitor Analysis",
    description:
      "User research, competitor analysis, user journeys and Microsoft Clarity insights to understand real behaviour, find usability issues and guide design decisions.",
    shots: [
      {
        src: "/images/projects/sitebari.png",
        alt: "SiteBari case study",
        href: "https://tarikul.framer.ai/work/site-bari",
      },
      {
        src: "/images/projects/mailbari.jpg",
        alt: "MailBari case study",
        href: "https://tarikul.framer.ai/work/mail-bari",
      },
    ],
  },
];

// PLACEHOLDER: replace with real client quotes
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Add a short quote from a client or teammate about working with you here.",
    name: "Client Name",
    role: "Role, Company",
  },
  {
    quote:
      "A second quote works best when it mentions a result, like faster onboarding or more sign-ups.",
    name: "Client Name",
    role: "Role, Company",
  },
  {
    quote:
      "Keep each quote to two or three lines so the cards stay the same height.",
    name: "Client Name",
    role: "Role, Company",
  },
];

// PLACEHOLDER: replace with your real experience
export const EXPERIENCE: Experience[] = [
  {
    period: "2025 — Present",
    role: "Product Designer",
    company: "Company Name",
    description:
      "Leading end-to-end design for core product features, from research to hand-off.",
  },
  {
    period: "2024 — 2025",
    role: "UI/UX Designer",
    company: "Company Name",
    description:
      "Designed web and mobile interfaces and helped build the team's component library.",
  },
];

export const FAQS: Faq[] = [
  {
    question: "What does your design process look like?",
    answer:
      "I start by understanding the problem and the users, then move through flows, wireframes and high-fidelity UI, testing along the way.",
  },
  {
    question: "Which tools do you use?",
    answer:
      "Mainly Figma for design and prototyping, plus FigJam for workshops and mapping user flows.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Each project includes review rounds at key stages, so feedback is built into the process rather than added at the end.",
  },
  {
    question: "Do you work with developers?",
    answer:
      "Yes. I prepare clean, organised files and stay involved during development to keep the build true to the design.",
  },
  {
    question: "How do we start a project?",
    answer:
      "Send me an email with a short brief. I'll reply to set up a call and discuss goals, timeline and budget.",
  },
];
