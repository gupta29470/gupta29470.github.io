"use client";

import { useEffect, useId, useRef, useState } from "react";

import { profile } from "@/content/work";

const sections = [
  { label: "Work", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

/**
 * The small-screen section menu. The desktop nav is hidden below sm, so this is
 * the only way to jump between sections on a phone. It closes on Escape, on an
 * outside pointer, and after a link is chosen.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative sm:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="border border-ink bg-paper px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-paper-deep"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <div
          id={menuId}
          className="absolute right-0 top-full z-50 mt-4 w-60 border border-ink bg-paper p-2 shadow-[4px_4px_0_var(--color-ink)]"
        >
          <p className="meta px-2 py-1">Sections</p>
          <nav aria-label="Sections">
            {sections.map((section) => (
              <a
                key={section.href}
                href={section.href}
                onClick={() => setOpen(false)}
                className="block border-t border-rule px-2 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-paper-deep"
              >
                {section.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${profile.email}?subject=Applied%20AI%20engineering`}
            onClick={() => setOpen(false)}
            className="mt-2 block border border-ink bg-ink px-2 py-2.5 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-paper transition-colors duration-200 hover:bg-paper hover:text-ink"
          >
            Email me ↗
          </a>
        </div>
      ) : null}
    </div>
  );
}
