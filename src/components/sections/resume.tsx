import Container from "@/components/shared/container";
import SectionTitle from "@/components/shared/section-title";
import { EXPERIENCE } from "@/lib/constants";

export default function Resume() {
  return (
    <section id="resume" className="bg-surface py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <SectionTitle
          eyebrow="Resume"
          title="My journey so far."
          description="2+ years designing digital products for web and mobile."
        />

        <ol className="border-l-2 border-primary-100">
          {EXPERIENCE.map((job) => (
            <li key={job.period} className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-surface bg-primary" />
              <p className="text-sm font-semibold text-primary">{job.period}</p>
              <h3 className="mt-2 text-xl font-bold text-ink">{job.role}</h3>
              <p className="font-medium text-muted">{job.company}</p>
              <p className="mt-3 text-muted">{job.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
