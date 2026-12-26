"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link aria-current={active ? "page" : undefined} className={active ? "font-semibold text-blue-700 underline underline-offset-4" : "text-zinc-700 hover:text-blue-700"} href={href}>
      {children}
    </Link>
  );
}
