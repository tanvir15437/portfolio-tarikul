"use client"; // The filter buttons change what is shown

import { useState } from "react";
import ProjectCard from "@/components/projects/project-card";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types";

type Filter = "All" | ProjectCategory;

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  // Only offer filters that at least one project uses, in a fixed order
  const order: ProjectCategory[] = ["Website", "SaaS Product", "UX Research"];
  const filters: Filter[] = [
    "All",
    ...order.filter((c) => projects.some((p) => p.categories.includes(c))),
  ];
  const count = (f: Filter) =>
    f === "All"
      ? projects.length
      : projects.filter((p) => p.categories.includes(f)).length;

  const shown =
    filter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === f
                ? "border-primary bg-primary text-white"
                : "border-line text-ink hover:border-primary hover:text-primary",
            )}
          >
            {f}
            <span
              className={cn(
                "ml-1.5",
                filter === f ? "text-primary-100" : "text-muted",
              )}
            >
              {count(f)}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-x-6 gap-y-14 md:mt-12 md:grid-cols-2">
        {shown.map((project) => (
          // Keyed by filter so cards fade in again whenever the filter changes
          <div key={`${filter}-${project.slug}`} className="work-in">
            <ProjectCard
              project={project}
              number={projects.indexOf(project) + 1}
            />
          </div>
        ))}
      </div>
    </>
  );
}
