import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

// One project in the /projects grid. The whole card links to its case study.
export default function ProjectCard({
  project,
  number,
}: {
  project: Project;
  number: number;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={`${project.title} case study cover`}
          width={1600}
          height={1200}
          sizes="(min-width: 1440px) 610px, (min-width: 768px) 50vw, 100vw"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {pad(number)}
        </span>
        {/* Appears on hover, same as the service cards on the home page */}
        <span className="absolute bottom-4 left-4 grid size-20 scale-75 place-items-center rounded-full bg-primary text-center text-xs leading-tight font-semibold text-white opacity-0 shadow-lg transition duration-300 group-hover:scale-100 group-hover:opacity-100">
          View
          <br />
          Case
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h2 className="font-display text-3xl leading-none font-medium text-ink uppercase transition-colors group-hover:text-primary md:text-4xl">
          {project.title}
        </h2>
        <span className="pt-1 text-sm font-medium text-muted">
          {project.year}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-primary uppercase">
        {project.role}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.categories.map((category) => (
          <li
            key={category}
            className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted"
          >
            {category}
          </li>
        ))}
      </ul>
    </Link>
  );
}
