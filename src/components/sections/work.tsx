import Link from "next/link";
import Container from "@/components/shared/container";
import SectionTitle from "@/components/shared/section-title";
import { ArrowUpRight } from "@/components/shared/icons";
import { PROJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const backgrounds = [
  "from-primary-500 to-primary-700",
  "from-primary-100 to-primary-500",
  "from-primary-700 to-primary-900",
  "from-primary-50 to-primary-100",
];

// A simple screen mock-up, shown until real project images are added.
function Mockup({ mobile, dark }: { mobile: boolean; dark: boolean }) {
  const card = dark ? "bg-white" : "bg-white shadow-lg";
  return (
    <div
      className={cn(
        "rounded-2xl p-3 transition-transform duration-500 group-hover:-translate-y-2",
        card,
        mobile ? "h-[78%] w-[34%]" : "h-[62%] w-[72%]",
      )}
    >
      <div className="flex gap-1.5">
        <span className="size-2 rounded-full bg-primary-100" />
        <span className="size-2 rounded-full bg-primary-100" />
        <span className="size-2 rounded-full bg-primary-100" />
      </div>
      <div className="mt-3 h-3 w-1/2 rounded-full bg-primary" />
      <div className="mt-2 h-2 w-3/4 rounded-full bg-line" />
      <div className={cn("mt-4 grid gap-2", mobile ? "grid-cols-1" : "grid-cols-3")}>
        <div className="h-10 rounded-lg bg-primary-50" />
        <div className="h-10 rounded-lg bg-primary-50" />
        <div className="h-10 rounded-lg bg-primary-50" />
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-20 md:py-28">
      <Container>
        <SectionTitle
          eyebrow="Selected work"
          title="Projects I'm proud of."
          description="A selection of products I've designed, from early research to polished interfaces."
        />

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {PROJECTS.map((project, i) => {
            const bg = backgrounds[i % backgrounds.length];
            return (
              <Link key={project.title} href={project.href} className="group block">
                <div
                  className={cn(
                    "flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br",
                    bg,
                  )}
                >
                  <Mockup
                    mobile={project.category.startsWith("Mobile")}
                    dark={i % 4 === 0 || i % 4 === 2}
                  />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-ink transition-colors group-hover:text-primary">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {project.category} · {project.year}
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight width={18} height={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
