import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionTitleProps) {
  const light = tone === "light";
  return (
    <div
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}
    >
      <p
        className={cn(
          "text-sm font-semibold tracking-wide uppercase",
          light ? "text-primary-100" : "text-primary",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 text-3xl font-bold tracking-tight md:text-5xl",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base md:text-lg",
            light ? "text-primary-100" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
