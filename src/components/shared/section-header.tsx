import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/shared/icons";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string; // small label above the title
  title: string;
  link?: { label: string; href: string }; // optional link on the right
  as?: "h1" | "h2"; // h1 on a page's own header, h2 inside the home page
  children?: ReactNode; // extra text under the title
  className?: string;
};

// Big section heading on the left, a "view all" style link on the right
export default function SectionHeader({
  eyebrow,
  title,
  link,
  as: Heading = "h2",
  children,
  className,
}: SectionHeaderProps) {
  const internal = link?.href.startsWith("/");
  const linkClass =
    "group inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink uppercase transition-colors hover:border-primary hover:text-primary";
  const arrow = (
    <ArrowUpRight
      width={16}
      height={16}
      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  );

  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-6",
        className,
      )}
    >
      <div>
        <p className="text-sm font-medium text-primary uppercase">
          {eyebrow} ↴
        </p>
        <Heading className="mt-3 font-display text-5xl leading-none font-medium text-ink uppercase md:text-7xl">
          {title}
        </Heading>
        {children}
      </div>
      {link &&
        (internal ? (
          // Pages on this site open in the same tab
          <Link href={link.href} className={linkClass}>
            {link.label}
            {arrow}
          </Link>
        ) : (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {link.label}
            {arrow}
          </a>
        ))}
    </div>
  );
}
