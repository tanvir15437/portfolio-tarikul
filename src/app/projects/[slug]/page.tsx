import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseSection from "@/components/projects/case-section";
import Contact from "@/components/sections/contact";
import Container from "@/components/shared/container";
import { ArrowUpRight } from "@/components/shared/icons";
import { CASE_STUDIES } from "@/lib/case-studies";
import { PROJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const pad = (n: number) => String(n).padStart(2, "0");

// Build every case study page ahead of time; any other slug shows the 404 page
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

function getProject(slug: string) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const study = CASE_STUDIES[slug];
  if (index === -1 || !study) return null;
  // The next case study loops back to the first one at the end
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { project: PROJECTS[index], study, index, next };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = getProject(slug);
  if (!found) return {};
  return {
    title: `${found.project.title} · Case study · Tarikul Islam`,
    description: found.study.intro,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const found = getProject(slug);
  if (!found) notFound();
  const { project, study, index, next } = found;

  const meta = [
    { label: "Client", value: study.client },
    { label: "Timeline", value: study.timeline },
    { label: "Year", value: project.year },
    { label: "Role", value: project.role },
  ];

  return (
    <main>
      <article className="pt-10 md:pt-14">
        <Container>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary"
          >
            <ArrowUpRight width={16} height={16} className="-rotate-135" />
            All projects
          </Link>

          {/* Header */}
          <header className="mt-10 md:mt-14">
            <p className="text-sm font-medium text-primary uppercase">
              Case study · {pad(index + 1)} ↴
            </p>
            <h1 className="mt-3 font-display text-6xl leading-none font-medium text-ink uppercase md:text-8xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
              {study.intro}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.categories.map((category) => (
                <li
                  key={category}
                  className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted"
                >
                  {category}
                </li>
              ))}
            </ul>
          </header>

          {/* Project facts, divided by lines like the stats row on the home page */}
          <dl className="mt-12 grid grid-cols-2 border-y border-line md:mt-16 md:grid-cols-4">
            {meta.map((item, i) => (
              <div
                key={item.label}
                className={cn(
                  "py-6 pr-4 md:px-6 md:first:pl-0",
                  i % 2 === 1 && "border-l border-line pl-4 md:pl-6",
                  i >= 2 && "border-t border-line md:border-t-0",
                  i === 2 && "md:border-l",
                )}
              >
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-2 text-base font-medium text-ink md:text-lg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <Image
            src={study.cover.src}
            alt={study.cover.alt}
            width={study.cover.width}
            height={study.cover.height}
            sizes="(min-width: 1440px) 1240px, 100vw"
            preload
            className="mt-12 h-auto w-full bg-surface md:mt-16"
          />

          {/* What changed: the three headline results */}
          <section className="mt-14 md:mt-20">
            <p className="text-sm font-medium text-primary uppercase">
              What changed ↴
            </p>
            <ol className="mt-6 grid gap-3 md:grid-cols-3">
              {study.highlights.map((highlight, i) => (
                <li
                  key={highlight}
                  className="flex min-h-48 flex-col justify-between gap-8 bg-surface p-6 md:p-8"
                >
                  <span className="font-display text-5xl leading-none font-medium text-primary">
                    {pad(i + 1)}
                  </span>
                  <p className="text-lg leading-snug font-medium text-ink">
                    {highlight}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-14 md:mt-20">
            {study.sections.map((section, i) => (
              <CaseSection
                key={section.title}
                section={section}
                number={i + 1}
              />
            ))}
          </div>

          {study.live && (
            <section className="border-t border-line py-14 md:py-20">
              <p className="text-sm font-medium text-primary uppercase">
                Live website ↴
              </p>
              <a
                href={study.live.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-4 font-display text-4xl leading-none font-medium text-ink uppercase transition-colors hover:text-primary md:text-6xl"
              >
                {study.live.label}
                <ArrowUpRight
                  width={40}
                  height={40}
                  className="size-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:size-10"
                />
              </a>
            </section>
          )}

          {/* Next case study */}
          <Link
            href={`/projects/${next.slug}`}
            className="group block border-t border-line py-14 md:py-20"
          >
            <p className="text-sm font-medium text-primary uppercase">
              Next case study ↴
            </p>
            <div className="mt-6 grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-display text-5xl leading-none font-medium text-ink uppercase transition-colors group-hover:text-primary md:text-7xl">
                  {next.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  {next.description}
                </p>
              </div>
              <div className="overflow-hidden bg-surface md:w-80">
                <Image
                  src={next.image}
                  alt=""
                  width={1600}
                  height={1200}
                  sizes="320px"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </Link>
        </Container>
      </article>
      <Contact />
    </main>
  );
}
