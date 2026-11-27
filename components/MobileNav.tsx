"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "@/content/landing";
import { CTA_TEXT, FORM_HREF } from "@/lib/config";

type NavItem = { label: string; href: string };

/** Menú de anclas para móvil y tableta. */
export default function MobileNav({
  items = nav,
  ctaText = CTA_TEXT,
  ctaHref = FORM_HREF,
}: {
  items?: NavItem[];
  ctaText?: string;
  ctaHref?: string;
} = {}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-xl border border-line text-ink transition-colors hover:bg-alt"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>
      {/* En tableta se muestra también el CTA junto al menú. */}
      <a
        href={ctaHref}
        className="order-first hidden min-h-11 items-center rounded-xl bg-brand px-4 text-[15px] font-semibold text-white hover:bg-brand-hover sm:inline-flex"
      >
        {ctaText}
      </a>
      {open && (
        <div
          id="menu-movil"
          className="absolute inset-x-0 top-16 border-b border-line bg-white px-5 pt-2 pb-5 shadow-lift"
        >
          <nav aria-label="Menú móvil">
            <ul className="flex flex-col">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-line text-base font-medium text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={ctaHref}
            onClick={() => setOpen(false)}
            className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-brand px-5 font-semibold text-white hover:bg-brand-hover"
          >
            {ctaText}
          </a>
        </div>
      )}
    </div>
  );
}
