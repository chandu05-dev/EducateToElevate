"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "./container";
import { NavLinks } from "./nav-links";
import { siteConfig } from "@/src/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex min-h-20 items-center justify-between">
        <Link href="/" className="text-xl font-bold text-slate-900">
          {siteConfig.name}
        </Link>

        <div className="hidden lg:block">
          <NavLinks />
        </div>

        <div className="hidden lg:block">
          <Link
            href="/donate"
            className="inline-flex items-center rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Donate
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          Menu
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="py-4">
            <NavLinks mobile />
          </Container>
        </div>
      )}
    </header>
  );
}