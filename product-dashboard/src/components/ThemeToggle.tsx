"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const enabled = localStorage.getItem("product-dashboard-theme") === "dark";
    document.documentElement.classList.toggle("dark", enabled);
    queueMicrotask(() => setDark(enabled));
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("product-dashboard-theme", next ? "dark" : "light");
  }
  return <button aria-label={`Switch to ${dark ? "light" : "dark"} mode`} className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800" onClick={toggle} type="button">{dark ? "Light" : "Dark"}</button>;
}
