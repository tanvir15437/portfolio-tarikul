import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Centers content and keeps the same side spacing on every section.
export default function Container({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1440px] px-6 md:px-10 xl:px-[100px]",
        className,
      )}
      {...props}
    />
  );
}
