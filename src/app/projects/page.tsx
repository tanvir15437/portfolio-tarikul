import type { Metadata } from "next";
import ProjectsGrid from "@/components/projects/projects-grid";
import Contact from "@/components/sections/contact";
import Container from "@/components/shared/container";
import SectionHeader from "@/components/shared/section-header";
import { PROJECTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects · Tarikul Islam",
  description:
    "Case studies in UX research, SaaS products and websites by Tarikul Islam.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <SectionHeader
            as="h1"
            eyebrow="Projects"
            title="All projects"
            className="border-b border-line pb-10 md:pb-14"
          >
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              Research, product thinking and design for SaaS products and
              websites, from the first problem to the shipped experience.
            </p>
          </SectionHeader>

          <div className="mt-10 md:mt-12">
            <ProjectsGrid projects={PROJECTS} />
          </div>
        </Container>
      </section>
      <Contact />
    </main>
  );
}
