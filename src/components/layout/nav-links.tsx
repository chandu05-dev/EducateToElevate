"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/src/data/navigation";
import { cn } from "@/src/lib/utils";

export function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "flex",
        mobile ? "flex-col gap-3" : "items-center gap-6"
      )}
    >
      {navigation.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-blue-700",
              isActive ? "text-blue-700" : "text-slate-700"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}