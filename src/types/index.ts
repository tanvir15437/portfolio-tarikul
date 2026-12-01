export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  category: string;
  year: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  tags: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Experience = {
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
