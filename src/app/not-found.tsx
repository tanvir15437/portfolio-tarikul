import Link from "next/link";
import StatusPanel from "@/components/shared/status-panel";

export default function NotFound() {
  return (
    <StatusPanel>
      <p className="font-display text-[clamp(6rem,22vw,14rem)] leading-[0.85] font-medium text-primary">
        404
      </p>
      <h1 className="mt-6 font-display text-4xl leading-none font-medium text-ink uppercase md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Back home
        </Link>
        <Link
          href="/projects"
          className="rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
        >
          View projects
        </Link>
      </div>
    </StatusPanel>
  );
}
