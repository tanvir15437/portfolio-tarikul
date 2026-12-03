export type NavLink = {
  label: string;
  href: string;
};

export type ProjectCategory = "Website" | "SaaS Product" | "UX Research";

export type Project = {
  slug: string; // the page lives at /projects/<slug>
  title: string;
  role: string;
  year: string;
  description: string;
  image: string; // cover, file in public/
  categories: ProjectCategory[]; // used by the filter on /projects
};

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type CaseStep = {
  title: string;
  text: string;
  image?: CaseImage;
};

// One block of a case study. Every field is optional so each block
// can be just a title + image, or a full story with steps.
export type CaseSection = {
  title: string;
  tag?: string; // small label next to the title, e.g. "NDA Protected"
  lead?: string; // one bold sentence
  body?: string[];
  points?: string[];
  compare?: { before: string[]; after: string[] };
  steps?: CaseStep[];
  images?: CaseImage[];
  note?: string; // small print under the block
};

export type CaseStudy = {
  intro: string;
  client: string;
  timeline: string;
  cover: CaseImage;
  highlights: string[];
  sections: CaseSection[];
  live?: { label: string; href: string };
};

export type ServiceShot = {
  src: string; // file in public/
  alt: string;
  href: string; // Dribbble shot or case study
};

export type Service = {
  title: string;
  description: string;
  shots: ServiceShot[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Experience = {
  initials: string; // shown when there is no logo
  logo?: string; // file in public/
  period: string;
  role: string;
  company: string;
  description: string;
};

export type AboutCard = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type ProcessStep = {
  title: string;
  description: string;
  tools: string[];
  timeline: string;
  image: string; // file in public/
};
