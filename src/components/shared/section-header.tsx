import { ArrowUpRight } from "@/components/shared/icons";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string; // small label above the title
  title: string;
  link?: { label: string; href: string }; // optional link on the right
  className?: string;
};

// Big section heading on the left, a "view all" style link on the right
export default function SectionHeader({
  eyebrow,
  title,
  link,
  className,
}: SectionHeaderProps) {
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
        <h2 className="mt-3 font-display text-5xl leading-none font-medium text-ink uppercase md:text-7xl">
          {title}
        </h2>
      </div>
      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink uppercase transition-colors hover:border-primary hover:text-primary"
        >
          {link.label}
          <ArrowUpRight
            width={16}
            height={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      )}
    </div>
  );
}
