import Image from "next/image";
import type { ReactNode } from "react";
import Showreel from "@/components/sections/showreel";
import { Plus } from "@/components/shared/icons";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ROLES = ["UI Designer", "Product Designer", "UX Researcher"];

const STATS = [
  { value: "6000", label: "Active users on products I've designed" },
  { value: "2", label: "Years of experience in product design" },
];

// The "+" marks sitting on the corners of the grid lines
function CornerMark({ className }: { className: string }) {
  return (
    <Plus
      width={18}
      height={18}
      strokeWidth={1.25}
      className={cn("absolute z-10 text-ink", className)}
    />
  );
}

// One column of the grid: keeps the vertical lines in the same place on every row
function GridColumn({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    // Panel sits 20px from the screen edge, so 60px more puts the lines at 80px
    <div className="mx-auto max-w-[1400px] px-2 md:px-3 xl:px-[60px]">
      <div className={cn("relative border-x border-line", className)}>
        {children}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    // Outer gap around the panel (like a card on the page)
    <section className="px-2 pt-2 md:px-3 md:pt-3 xl:px-5 xl:pt-5">
      {/* The panel: its own background, rounded corners, all grid lines stay inside */}
      <div className="overflow-hidden rounded-[2rem] bg-surface">
        {/* Top row: intro text + profile card */}
        <GridColumn className="grid gap-10 px-2 pt-14 pb-14 md:px-4 md:pt-20 md:pb-20 xl:px-5 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            {/* 44px on a 1440px screen, scaling down a little on smaller laptops */}
            <h1 className="font-display text-[1.875rem] leading-[1.08] font-medium text-ink uppercase sm:text-4xl lg:text-[2.1rem] xl:text-[clamp(2.2rem,calc(4.5vw-1.3rem),2.75rem)]">
              I&apos;m Tarikul Islam, a UI/UX & Product Designer combining
              design thinking with AI to solve complex problems.
            </h1>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-ink"
            >
              <span className="border-b border-ink pb-0.5 transition-colors group-hover:border-primary group-hover:text-primary">
                Email me
              </span>
              <Plus
                width={16}
                height={16}
                strokeWidth={1.5}
                className="transition-transform group-hover:rotate-90"
              />
            </a>
          </div>

          <div className="flex gap-2">
            <div className="shrink-0 rounded-2xl bg-white p-1.5 shadow-sm">
              <Image
                src="/images/tarikul-islam.png"
                alt="Portrait of Tarikul Islam"
                width={1000}
                height={1056}
                preload
                sizes="160px"
                className="h-40 w-34 rounded-xl object-cover sm:h-44 sm:w-36"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between rounded-2xl bg-white p-5 shadow-sm sm:w-64 sm:flex-none">
              <div>
                <p className="font-display text-xl leading-tight font-semibold text-ink uppercase sm:text-2xl">
                  Tarikul Islam
                </p>
                <p className="mt-1 text-sm text-muted">
                  UI/UX & Product Designer
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2.5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Let&apos;s Talk
                <span className="size-1.5 rounded-full bg-white" />
              </a>
            </div>
          </div>
        </GridColumn>

        {/* Middle row: stats + big word, framed by full-width lines */}
        <div className="border-y border-line">
          <GridColumn className="grid grid-cols-2 lg:grid-cols-[16rem_16rem_1fr]">
            <CornerMark className="-top-[9.5px] -left-[9.5px]" />
            <CornerMark className="-top-[9.5px] -right-[9.5px]" />
            <CornerMark className="-bottom-[9.5px] -left-[9.5px]" />
            <CornerMark className="-right-[9.5px] -bottom-[9.5px]" />

            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "flex h-56 flex-col justify-between p-4 md:h-[250px] md:p-6",
                  i > 0 && "border-l border-line",
                )}
              >
                <p className="ml-auto text-right text-[13px] leading-snug font-medium text-ink uppercase md:text-base">
                  {stat.label}
                </p>
                {/* First box: number on the left. Second box: number on the right. */}
                <p
                  className={cn(
                    "font-display text-[3.25rem] leading-none font-medium text-ink md:text-[4.5rem]",
                    i > 0 && "text-right",
                  )}
                >
                  {stat.value}
                  <span className="font-medium text-primary">+</span>
                </p>
              </div>
            ))}

            <div className="@container col-span-2 flex items-center justify-center overflow-hidden border-t border-line px-6 py-10 lg:col-span-1 lg:border-t-0 lg:border-l lg:px-6 lg:py-0">
              <p
                aria-hidden
                className="font-display text-[min(186px,27cqw)] leading-[0.85] font-medium tracking-[0.01em] text-ink uppercase"
              >
                Creative
              </p>
            </div>
          </GridColumn>
        </div>

        {/* Bottom row: the lines continue, with the video below */}
        <GridColumn className="px-2 pt-14 pb-14 md:px-4 md:pt-16 md:pb-20 xl:px-5">
          {/* Three roles above the video: left, center, right */}
          <ul className="mb-4 flex justify-between gap-2 text-xs font-medium text-primary uppercase md:mb-5 md:text-sm">
            {ROLES.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <Showreel />
        </GridColumn>
      </div>
    </section>
  );
}
