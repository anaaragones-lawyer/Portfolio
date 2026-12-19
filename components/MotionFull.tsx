"use client";

import { LazyMotion, domMax } from "framer-motion";

/* Mismo contenedor que el portfolio de Bellido. domMax porque el subrayado del menú se desliza de un enlace a otro
   con layoutId. Las funciones de framer-motion se cargan aparte del resto del JS. */
export default function MotionFull({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domMax}>{children}</LazyMotion>;
}
