import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink"
    >
      <Image
        src="/images/logo.png"
        alt=""
        width={36}
        height={36}
        className="size-9"
      />
      <span>
        Tarikul<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
