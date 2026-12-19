"use client";

import { useSyncExternalStore } from "react";

type ThemeId = "dossier" | "specimen";

const THEMES: { id: ThemeId; label: string }[] = [
  { id: "dossier", label: "Dossier" },
  { id: "specimen", label: "Specimen" },
];

const STORAGE_KEY = "portfolio-theme";
const CHANGE_EVENT = "portfolio-theme-change";

function readTheme(): ThemeId {
  return document.documentElement.dataset.theme === "specimen" ? "specimen" : "dossier";
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function applyTheme(next: ThemeId) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Private mode can make localStorage throw. The switch still works for
    // this page load; only persistence is lost.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * The visible theme switch. It writes the token namespace on <html> and keeps
 * the choice in localStorage. The inline script in layout.tsx reads the same
 * key before first paint, so reloading in Specimen does not flash Dossier.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dossier" as ThemeId);

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex shrink-0 items-center border border-ink bg-paper p-0.5"
    >
      {THEMES.map((item) => {
        const active = theme === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => applyTheme(item.id)}
            aria-pressed={active}
            className={`px-2 py-1 font-mono text-[9px] leading-none uppercase tracking-[0.12em] transition-colors duration-200 ${
              active ? "bg-ink text-paper" : "text-ink hover:bg-paper-deep"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
