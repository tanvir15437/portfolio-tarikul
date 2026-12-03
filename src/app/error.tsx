"use client"; // Error pages must be Client Components

import Link from "next/link";
import { useEffect } from "react";
import StatusPanel from "@/components/shared/status-panel";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPanel>
      <p className="text-sm font-medium text-primary uppercase">Error ↴</p>
      <h1 className="mt-3 font-display text-5xl leading-none font-medium text-ink uppercase md:text-7xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        This page didn&apos;t load properly. Try again, or head back to the home
        page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
        >
          Back home
        </Link>
      </div>
    </StatusPanel>
  );
}
