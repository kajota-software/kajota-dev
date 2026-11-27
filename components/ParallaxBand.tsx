"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Props = {
  video: string;
  poster: string;
  text: string;
};

const DESKTOP = "(min-width: 768px)";

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** true en pantallas de tablet/escritorio. En el servidor asume móvil (solo poster). */
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
}

/**
 * Franja de transición a todo el ancho con video de fondo en parallax.
 * - El video se mueve más lento que el scroll (translateY con framer-motion).
 * - El video solo se descarga cuando la franja se acerca a la pantalla;
 *   antes, y siempre en móvil o con "reducir movimiento", se ve el poster.
 * - Se pausa cuando sale de la pantalla.
 */
export default function ParallaxBand({ video, poster, text }: Props) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const animated = isDesktop && !reduceMotion;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // Carga diferida y pausa fuera de pantalla.
  useEffect(() => {
    const el = ref.current;
    if (!el || !animated || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animated]);

  return (
    <section
      ref={ref}
      aria-label={text}
      className="relative isolate flex min-h-[60svh] items-center overflow-hidden bg-white md:min-h-[75svh]"
    >
      {/* Medio más alto que la franja (130%) para que el desplazamiento no deje bordes. */}
      <motion.div
        aria-hidden
        style={{ y: animated ? y : 0 }}
        className="absolute inset-x-0 -top-[15%] -bottom-[15%] -z-20 grayscale contrast-[1.05]"
      >
        <Image src={poster} alt="" fill sizes="100vw" className="object-cover" />
        {animated && near && (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
      </motion.div>
      {/* Capa blanca para mantener la web clara y el texto legible. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-white/55" />

      <div className="mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8">
        <p
          data-reveal
          className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl"
        >
          {text}
        </p>
      </div>
    </section>
  );
}
