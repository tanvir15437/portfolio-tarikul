// Joins class names and skips empty ones.
// Example: cn("px-4", isActive && "font-bold") → "px-4 font-bold"
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
