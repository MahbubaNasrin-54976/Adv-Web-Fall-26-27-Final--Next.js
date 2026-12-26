"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" }, { href: "/products", label: "Products" },
  { href: "/about", label: "About" }, { href: "/help", label: "Help" },
  { href: "/rendering", label: "Rendering" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="border-b border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900"><nav aria-label="Main navigation" className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4"><Link className="font-bold tracking-tight text-zinc-950 dark:text-white" href="/" onClick={() => setOpen(false)}>Product Inventory</Link><div className="flex items-center gap-2"><ThemeToggle /><button aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} className="rounded-lg border border-zinc-300 px-3 py-2 text-sm md:hidden dark:border-zinc-600" onClick={() => setOpen((value) => !value)} type="button">{open ? "Close" : "Menu"}</button></div><div className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 md:flex md:w-auto md:flex-row md:items-center md:gap-5`}>{links.map((link) => { const active = link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`); return <Link aria-current={active ? "page" : undefined} className={`rounded-md px-2 py-2 hover:bg-zinc-100 hover:text-brand dark:hover:bg-zinc-800 ${active ? "font-semibold text-brand dark:text-blue-300" : "text-zinc-700 dark:text-zinc-200"}`} href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</Link>; })}</div></nav></header>;
}
