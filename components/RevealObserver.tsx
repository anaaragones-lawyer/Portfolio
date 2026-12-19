"use client";

import { useEffect } from "react";

/* Un solo IntersectionObserver para todas las entradas de la página (en vez de un observador por elemento).
   Cada [data-reveal] recibe la clase "is-in" al acercarse a la pantalla (también los que React cree más tarde). Al montar marca <html> con "reveal-ready":
   el script del <head> espera esa marca; si a los 3 s no llegó, muestra todo (ver app/layout.tsx). */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const pendientes = (n: ParentNode) => Array.from(n.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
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
    pendientes(document).forEach((el) => io.observe(el));
    /* Si React vuelve a crear una tarjeta (por ejemplo al cambiar de idioma), la nueva también entra por scroll: sin
       esto quedaba para siempre en opacity 0 */
    const mo = new MutationObserver((cambios) => {
      for (const c of cambios) {
        c.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-reveal]:not(.is-in)")) io.observe(n);
          pendientes(n).forEach((el) => io.observe(el));
        });
      }
    });
    mo.observe(document.getElementById("contenido") ?? document.body, { childList: true, subtree: true });
    root.classList.add("reveal-ready");
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
