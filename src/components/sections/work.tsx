"use client"; // Watches scrolling to know which project is in view

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Container from "@/components/shared/container";
import { ArrowUpRight } from "@/components/shared/icons";
import SectionHeader from "@/components/shared/section-header";
import { PROJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

function CaseStudyLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink"
    >
      <span className="border-b border-ink pb-0.5 transition-colors group-hover:border-primary group-hover:text-primary">
        View case study
      </span>
      <ArrowUpRight
        width={16}
        height={16}
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <h3 className="font-display text-5xl leading-none font-medium text-ink uppercase lg:text-[2.75rem] xl:text-[3.25rem]">
        {project.title}
      </h3>
      <p className="mt-4 text-sm font-medium text-primary uppercase">
        {project.role} · {project.year}
      </p>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
        {project.description}
      </p>
      <CaseStudyLink href={project.href} />
    </>
  );
}

function Cover({ project }: { project: Project }) {
  return (
    <Image
      src={project.image}
      alt={`${project.title} case study cover`}
      width={1600}
      height={1200}
      sizes="(min-width: 1024px) 600px, 100vw"
      className="aspect-[4/3] w-full bg-surface object-cover"
    />
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The active project is the last image whose top has passed the middle of the screen
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const middle = window.innerHeight / 2;
      let next = 0;
      imageRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= middle) next = i;
      });
      setActive(next);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update); // at most once per frame
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function scrollToProject(i: number) {
    imageRefs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const project = PROJECTS[active];

  return (
    <section id="work" className="pt-16 pb-10 md:pt-24 md:pb-14 lg:pb-0">
      <Container>
        <SectionHeader
          eyebrow="Project"
          title="Featured works"
          link={{
            label: "View all projects",
            href: "https://tarikul.framer.ai/work",
          }}
          className="border-b border-line pb-10 md:pb-14"
        />

        {/* Desktop: sticky details on the left, scrolling images on the right */}
        <div className="hidden lg:grid lg:grid-cols-[5fr_7fr]">
          <div className="sticky top-18 flex h-[calc(100svh-4.5rem)] flex-col justify-between pt-10 pb-24 pr-8 xl:pr-10">
            <div className="flex items-start justify-between gap-6">
              <ul className="space-y-1">
                {PROJECTS.map((p, i) => (
                  <li key={p.title}>
                    <button
                      type="button"
                      onClick={() => scrollToProject(i)}
                      className={cn(
                        "cursor-pointer text-base transition-colors hover:text-primary",
                        i === active ? "font-semibold text-ink" : "text-muted",
                      )}
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
              </ul>
              <p
                key={`n-${active}`}
                className="work-in font-display text-5xl leading-none font-medium text-primary xl:text-6xl"
              >
                {pad(active + 1)}
              </p>
            </div>

            <div key={`d-${active}`} className="work-in">
              <Details project={project} />
            </div>
          </div>

          {/* The left border is the middle line: it runs to the bottom of the section */}
          <div className="border-l border-line pl-8 xl:pl-10">
            {PROJECTS.map((p, i) => (
              // Each image gets one full screen, so only one project is visible at a time
              <div
                key={p.title}
                ref={(el) => {
                  imageRefs.current[i] = el;
                }}
                className="flex h-[calc(100svh-4.5rem)] items-center"
              >
                <Cover project={p} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile and tablet: one project after another */}
        <div className="divide-y divide-line lg:hidden">
          {PROJECTS.map((p, i) => (
            <article key={p.title} className="py-10">
              <p className="mb-5 font-display text-5xl leading-none font-medium text-primary">
                {pad(i + 1)}
              </p>
              <Cover project={p} />
              <div className="mt-6">
                <Details project={p} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
