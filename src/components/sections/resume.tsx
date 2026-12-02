import Image from "next/image";
import Container from "@/components/shared/container";
import { Download } from "@/components/shared/icons";
import { CV_URL, EXPERIENCE } from "@/lib/constants";

export default function Resume() {
  return (
    <section id="resume" className="pb-20 md:pb-28">
      <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* Left: stays in view while the list scrolls on large screens */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-medium text-primary uppercase">
            Experience ↴
          </p>
          <h2 className="mt-3 font-display text-5xl leading-none font-medium text-ink uppercase md:text-7xl">
            My past work experience
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            2+ years designing SaaS products, websites and mobile apps, from
            in-house product teams to freelance clients.
          </p>
          <a
            href={CV_URL}
            download
            className="group mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Download full resume
            <Download
              width={16}
              height={16}
              className="transition-transform group-hover:translate-y-0.5"
            />
          </a>
        </div>

        {/* Right: one row per job, divided by lines */}
        <ol>
          {EXPERIENCE.map((job) => (
            <li
              key={job.company + job.period}
              className="flex gap-5 border-t border-line py-10 first:pt-0 first:border-t-0 md:gap-8 lg:first:border-t lg:first:pt-10"
            >
              {/* Every logo sits in the same white square, so they all look the same size */}
              <span className="grid size-14 shrink-0 place-items-center overflow-hidden border border-line bg-white p-1.5 md:size-20 md:p-2">
                {job.logo ? (
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    width={160}
                    height={160}
                    className="size-full object-contain"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="font-display text-xl font-medium text-primary md:text-2xl"
                  >
                    {job.initials}
                  </span>
                )}
              </span>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-muted md:text-base">
                  {job.company}
                  <span className="h-px w-6 bg-line" />
                  {job.period}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                  {job.role}
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
                  {job.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
