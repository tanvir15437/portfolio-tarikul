import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-sm text-white">
        TI
      </span>
      <span>
        Tarikul<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
