"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { CTA_TEXT, FORM_HREF, FORM_ID } from "@/lib/config";

/**
 * Botón flotante en móvil. Aparece después del hero y se esconde
 * cuando el formulario está en pantalla, para no taparlo.
 */
export default function MobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const form = document.getElementById(FORM_ID);
    const io = form
      ? new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0 })
      : null;
    if (form && io) io.observe(form);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = pastHero && !formVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-4 shadow-[0_-4px_16px_rgb(22_32_46/0.08)] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <a
        href={FORM_HREF}
        tabIndex={show ? 0 : -1}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 font-semibold text-white hover:bg-brand-hover"
      >
        {CTA_TEXT}
        <ArrowDown aria-hidden className="size-4" />
      </a>
    </div>
  );
}
