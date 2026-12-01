"use client"; // Opens one step at a time

import Image from "next/image";
import { useState } from "react";
import Container from "@/components/shared/container";
import { Plus } from "@/components/shared/icons";
import SectionHeader from "@/components/shared/section-header";
import { PROCESS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ProcessStep } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

// White round "+" shown on closed steps
function PlusIcon() {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink">
      <Plus width={18} height={18} strokeWidth={2} />
    </span>
  );
}

function Tools({ tools }: { tools: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tools.map((tool) => (
        <li
          key={tool}
          className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white"
        >
          {tool}
        </li>
      ))}
    </ul>
  );
}

function Timeline({ value }: { value: string }) {
  return (
    <p className="flex items-center gap-3 text-sm font-medium text-white">
      Timeline <span className="h-px w-8 bg-white/70" /> {value}
    </p>
  );
}

function StepImage({
  step,
  className,
}: {
  step: ProcessStep;
  className?: string;
}) {
  return (
    <Image
      src={step.image}
      alt=""
      width={800}
      height={1000}
      sizes="300px"
      className={cn("object-cover", className)}
    />
  );
}

export default function Process() {
  // One step is always open (the first by default), so the layout never changes shape
  const [open, setOpen] = useState(0);

  return (
    <section id="process" className="pb-20 md:pb-28">
      <Container>
        <SectionHeader eyebrow="Process" title="My work process" />

        {/* Desktop: side-by-side cards; the open one grows wider */}
        <div className="mt-12 hidden h-[480px] gap-3 md:mt-16 lg:flex">
          {PROCESS.map((step, i) => {
            const isOpen = open === i;
            return (
              <div
                key={step.title}
                className={cn(
                  "relative overflow-hidden transition-[flex-grow,background-color] duration-500 ease-out",
                  isOpen
                    ? "grow bg-primary"
                    : "bg-surface hover:bg-primary-100",
                  isOpen ? "basis-0" : "w-28 shrink-0 grow-0",
                )}
              >
                {isOpen ? (
                  <div key="open" className="work-in flex h-full gap-6 p-7">
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-[2.5rem] leading-none font-medium text-white uppercase">
                          {step.title}
                        </h3>
                        <span className="font-display text-[2.5rem] leading-none font-medium text-primary-100/70">
                          {pad(i + 1)}
                        </span>
                      </div>
                      <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-primary-100">
                        {step.description}
                      </p>
                      <Tools tools={step.tools} />
                      <div className="mt-auto">
                        <Timeline value={step.timeline} />
                      </div>
                    </div>
                    <StepImage
                      step={step}
                      className="h-full w-64 shrink-0 xl:w-72"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`Open step ${i + 1}: ${step.title}`}
                    className="flex h-full w-full cursor-pointer flex-col items-center justify-between py-7"
                  >
                    <span className="font-display text-[2.5rem] leading-none font-medium text-ink">
                      {pad(i + 1)}
                    </span>
                    {/* Step name written sideways so closed cards still say what they are */}
                    <span className="text-sm font-semibold tracking-wide text-muted uppercase [writing-mode:vertical-rl] rotate-180">
                      {step.title}
                    </span>
                    <PlusIcon />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile and tablet: stacked rows that expand */}
        <ul className="mt-12 space-y-3 lg:hidden">
          {PROCESS.map((step, i) => {
            const isOpen = open === i;
            return (
              <li
                key={step.title}
                className={cn(
                  "transition-colors duration-300",
                  isOpen ? "bg-primary text-white" : "bg-surface text-ink",
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center gap-4 p-5 text-left"
                >
                  <span
                    className={cn(
                      "font-display text-3xl leading-none font-medium",
                      isOpen ? "text-primary-100/70" : "text-primary",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="flex-1 font-display text-3xl leading-none font-medium uppercase">
                    {step.title}
                  </span>
                  {!isOpen && <PlusIcon />}
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="px-5 pb-6">
                      <p className="text-[15px] leading-relaxed text-primary-100">
                        {step.description}
                      </p>
                      <Tools tools={step.tools} />
                      <div className="mt-6">
                        <Timeline value={step.timeline} />
                      </div>
                      <StepImage
                        step={step}
                        className="mt-6 aspect-[4/3] w-full"
                      />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
