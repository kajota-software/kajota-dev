"use client";

import { useEffect } from "react";

/**
 * Anima la entrada de los elementos con [data-reveal] (ver globals.css).
 * Solo esconde lo que está debajo de la pantalla al cargar, y lo muestra
 * en cuanto asoma. Con prefers-reduced-motion, el CSS no anima nada.
 */
export default function RevealObserver() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-reveal", "shown");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0 },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      // Lo que ya se ve al cargar no se anima.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute("data-reveal", "pending");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      // Si el componente se desmonta, nada queda oculto.
      document
        .querySelectorAll('[data-reveal="pending"]')
        .forEach((el) => el.setAttribute("data-reveal", "shown"));
    };
  }, []);

  return null;
}
