"use client"; // Needs to remember open/closed, so it runs in the browser

import Link from "next/link";
import { useState } from "react";
import { Close, Menu } from "@/components/shared/icons";
import { CONTACT_EMAIL, NAV_LINKS } from "@/lib/constants";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-full border border-line text-ink"
      >
        {open ? <Close /> : <Menu />}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pt-2 pb-6 shadow-lg">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 text-lg font-medium text-ink"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 flex justify-center rounded-full bg-primary px-6 py-3 font-semibold text-white"
          >
            Let&apos;s Talk
          </a>
        </nav>
      )}
    </div>
  );
}
