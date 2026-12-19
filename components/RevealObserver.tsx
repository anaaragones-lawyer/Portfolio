"use client";

import { useEffect } from "react";

/* Un solo IntersectionObserver para todas las entradas de la página (en vez de un observador por elemento).
   Cada [data-reveal] recibe la clase "is-in" al acercarse a la pantalla. Al montar marca <html> con "reveal-ready":
   el script del <head> espera esa marca; si a los 3 s no llegó, muestra todo (ver app/layout.tsx). */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      root.classList.add("reveal-ready");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    root.classList.add("reveal-ready");
    return () => io.disconnect();
  }, []);
  return null;
}
