const BLOCKS = 8;

// Animated progress bar: blocks fill in one by one, then empty and repeat.
// The animation itself lives in globals.css (.loader-block, .loader-dot).
export default function Loader() {
  return (
    <div role="status" className="flex flex-col items-center gap-4">
      <p className="font-display text-2xl font-medium tracking-wide text-primary uppercase">
        loading
        <span className="loader-dot">.</span>
        <span className="loader-dot [animation-delay:0.2s]">.</span>
        <span className="loader-dot [animation-delay:0.4s]">.</span>
      </p>

      <div className="flex gap-1.5 rounded-full border-[3px] border-primary p-1.5">
        {Array.from({ length: BLOCKS }, (_, i) => (
          <span
            key={i}
            className="loader-block h-7 w-5 rounded-md bg-primary first:rounded-l-full last:rounded-r-full"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
