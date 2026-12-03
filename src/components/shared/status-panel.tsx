import type { ReactNode } from "react";
import { Plus } from "@/components/shared/icons";
import { cn } from "@/lib/utils";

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

// Same look as the hero: a rounded blue-grey panel with grid lines and "+" corner marks.
// Used by the 404, error and loading screens.
export default function StatusPanel({ children }: { children: ReactNode }) {
  return (
    <main className="px-2 pt-2 pb-10 md:px-3 md:pt-3 xl:px-5 xl:pt-5">
      <div className="overflow-hidden rounded-[2rem] bg-surface">
        <div className="mx-auto max-w-[1400px] px-2 md:px-3 xl:px-[60px]">
          <div className="relative border-x border-line">
            <div className="h-10 md:h-16" />
            <div className="relative border-y border-line">
              <CornerMark className="-top-[9.5px] -left-[9.5px]" />
              <CornerMark className="-top-[9.5px] -right-[9.5px]" />
              <CornerMark className="-bottom-[9.5px] -left-[9.5px]" />
              <CornerMark className="-right-[9.5px] -bottom-[9.5px]" />
              <div className="flex min-h-[55vh] flex-col items-center justify-center px-6 py-16 text-center">
                {children}
              </div>
            </div>
            <div className="h-10 md:h-16" />
          </div>
        </div>
      </div>
    </main>
  );
}
