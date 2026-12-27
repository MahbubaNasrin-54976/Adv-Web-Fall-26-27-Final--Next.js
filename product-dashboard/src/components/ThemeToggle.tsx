"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let enabled = false;
    try {
      enabled = localStorage.getItem("product-dashboard-theme") === "dark";
    } catch {
      enabled = false;
    }
    applyTheme(enabled);
    queueMicrotask(() => setDark(enabled));
  }, []);
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    applyTheme(next);
    setDark(next);
  }
  return <button aria-label={`Switch to ${dark ? "light" : "dark"} mode`} aria-pressed={dark} className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800" onClick={toggle} type="button">{dark ? "Light" : "Dark"}</button>;
}

function applyTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  try {
    localStorage.setItem("product-dashboard-theme", dark ? "dark" : "light");
  } catch {
    // The active theme still applies when browser storage is unavailable.
  }
}
