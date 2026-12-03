"use client"; // Opens and closes the service rows

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Container from "@/components/shared/container";
import { Plus } from "@/components/shared/icons";
import SectionHeader from "@/components/shared/section-header";
import { DRIBBBLE_URL, SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Services() {
  const [open, setOpen] = useState<number | null>(null); // which row is expanded

  return (
    <section id="services">
      <Container>
        {/* Top line: sits exactly halfway between Work and Services (same space above and below) */}
        <div className="border-t border-line pt-20 pb-20 md:pt-24 md:pb-28">
          <SectionHeader
            eyebrow="My services"
            title="How can I help you"
            link={{ label: "See more on Dribbble", href: DRIBBBLE_URL }}
          />

          <ul className="mt-12 space-y-4 md:mt-16">
            {SERVICES.map((service, i) => {
              const isOpen = open === i;
              const panelId = `service-panel-${i}`;
              return (
                <li
                  key={service.title}
                  className={cn(
                    "transition-colors duration-300",
                    isOpen
                      ? "bg-primary text-white"
                      : "bg-surface text-ink hover:bg-primary-100",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-5 py-6 text-left md:px-8 md:py-8"
                  >
                    <span className="text-2xl font-semibold tracking-tight md:text-4xl">
                      {service.title}
                    </span>
                    {/* Plus turns into a cross when open */}
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-300",
                        isOpen && "rotate-45",
                      )}
                    >
                      <Plus width={18} height={18} strokeWidth={2} />
                    </span>
                  </button>

                  {/* Grid row trick: animates the height from 0 to "auto" */}
                  <div
                    id={panelId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="px-5 pb-6 md:px-8 md:pb-8">
                        <p className="max-w-2xl text-[15px] leading-relaxed text-primary-100">
                          {service.description}
                        </p>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:gap-6">
                          {service.shots.map((shot) => (
                            <Link
                              key={shot.src}
                              href={shot.href}
                              // Case studies on this site open in the same tab, Dribbble in a new one
                              {...(!shot.href.startsWith("/") && {
                                target: "_blank",
                                rel: "noopener noreferrer",
                              })}
                              className="group relative block overflow-hidden"
                            >
                              <Image
                                src={shot.src}
                                alt={shot.alt}
                                width={1600}
                                height={1200}
                                sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
                                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <span className="absolute bottom-4 left-4 grid size-20 scale-75 place-items-center rounded-full bg-white text-center text-xs leading-tight font-semibold text-primary opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                                View
                                <br />
                                Details
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
