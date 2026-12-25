"use client";

import { useEffect } from "react";

const PENDIENTES = "[data-reveal]:not(.is-in), .tinta:not(.is-in)";

/* Las entradas de la página con pocos IntersectionObserver (en vez de uno por elemento). Cada elemento recibe su clase una
   sola vez:
   - [data-reveal]: "is-in" cuando ya asomó un poco por abajo;
   - [data-reveal="tarjeta"]: además "is-near" antes de asomar, para que al scrollear la tarjeta llegue visible. Lo que
     se estampa o se traza adentro (g-*) sigue esperando a "is-in", así se lo ve entrar;
   - .tinta (Tinta.tsx) y [data-reveal="texto"]: "is-in" apenas asoma el texto; ahí empieza a oscurecerse.
   También los que React cree más tarde. Al montar marca <html> con "reveal-ready": el script del <head> espera esa marca;
   si a los 3 s no llegó, muestra todo (ver app/layout.tsx). */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(PENDIENTES).forEach((el) => el.classList.add("is-in"));
      root.classList.add("reveal-ready");
      return;
    }
    const alAsomar = (clase: string, opciones?: IntersectionObserverInit) => {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add(clase);
          io.unobserve(e.target);
        }
      }, opciones);
      return io;
    };
    const general = alAsomar("is-in", { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const tarjetas = alAsomar("is-near", { rootMargin: "0px 0px 20% 0px" });
    const tinta = alAsomar("is-in");
    const observar = (el: Element) => {
      if (el.getAttribute("data-reveal") === "tarjeta") tarjetas.observe(el);
      (el.classList.contains("tinta") || el.getAttribute("data-reveal") === "texto" ? tinta : general).observe(el);
    };
    document.querySelectorAll(PENDIENTES).forEach(observar);
    /* Si React vuelve a crear una tarjeta (por ejemplo al cambiar de idioma), la nueva también entra por scroll: sin
       esto quedaba para siempre en opacity 0 */
    const mo = new MutationObserver((cambios) => {
      for (const c of cambios) {
        c.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches(PENDIENTES)) observar(n);
          n.querySelectorAll(PENDIENTES).forEach(observar);
        });
      }
    });
    mo.observe(document.getElementById("contenido") ?? document.body, { childList: true, subtree: true });
    root.classList.add("reveal-ready");
    return () => {
      [general, tarjetas, tinta].forEach((io) => io.disconnect());
      mo.disconnect();
    };
  }, []);
  return null;
}
