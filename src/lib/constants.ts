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

// PLACEHOLDER: replace with your real projects
export const PROJECTS: Project[] = [
  { title: "Fintech Banking App", category: "Mobile App · UX Research", year: "2026", href: "#" },
  { title: "SaaS Analytics Dashboard", category: "Web App · Product Design", year: "2025", href: "#" },
  { title: "E-commerce Mobile App", category: "Mobile App · UI Design", year: "2025", href: "#" },
  { title: "Healthcare Booking Platform", category: "Web App · UX Design", year: "2025", href: "#" },
  { title: "Travel Planner App", category: "Mobile App · Prototyping", year: "2024", href: "#" },
  { title: "Design System", category: "Design System · Components", year: "2024", href: "#" },
];

export const SERVICES: Service[] = [
  {
    title: "UI/UX Design",
    description: "Clean, intuitive interfaces for web and mobile, built around how people actually use them.",
    tags: ["User Flows", "Wireframes", "UI Design"],
  },
  {
    title: "Product Design",
    description: "From idea to shipped feature: shaping the problem, the solution and the details.",
    tags: ["Strategy", "MVP", "Iteration"],
  },
  {
    title: "Design Systems",
    description: "Reusable components and tokens that keep products consistent and teams fast.",
    tags: ["Components", "Tokens", "Documentation"],
  },
  {
    title: "Prototyping & Testing",
    description: "Interactive prototypes to test ideas with real users before a line of code is written.",
    tags: ["Prototypes", "Usability Tests", "Insights"],
  },
];

// PLACEHOLDER: replace with real client quotes
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Add a short quote from a client or teammate about working with you here.",
    name: "Client Name",
    role: "Role, Company",
  },
  {
    quote: "A second quote works best when it mentions a result, like faster onboarding or more sign-ups.",
    name: "Client Name",
    role: "Role, Company",
  },
  {
    quote: "Keep each quote to two or three lines so the cards stay the same height.",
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
    description: "Leading end-to-end design for core product features, from research to hand-off.",
  },
  {
    period: "2024 — 2025",
    role: "UI/UX Designer",
    company: "Company Name",
    description: "Designed web and mobile interfaces and helped build the team's component library.",
  },
];

export const FAQS: Faq[] = [
  {
    question: "What does your design process look like?",
    answer: "I start by understanding the problem and the users, then move through flows, wireframes and high-fidelity UI, testing along the way.",
  },
  {
    question: "Which tools do you use?",
    answer: "Mainly Figma for design and prototyping, plus FigJam for workshops and mapping user flows.",
  },
  {
    question: "How many revisions are included?",
    answer: "Each project includes review rounds at key stages, so feedback is built into the process rather than added at the end.",
  },
  {
    question: "Do you work with developers?",
    answer: "Yes. I prepare clean, organised files and stay involved during development to keep the build true to the design.",
  },
  {
    question: "How do we start a project?",
    answer: "Send me an email with a short brief. I'll reply to set up a call and discuss goals, timeline and budget.",
  },
];
