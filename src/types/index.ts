export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  role: string;
  year: string;
  description: string;
  image: string; // file in public/
  href: string; // full case study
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
