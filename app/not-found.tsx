"use client";

import { LanguageProvider, useSite } from "@/components/LanguageProvider";
import Error404 from "@/components/Error404";
import { withBasePath } from "@/lib/basePath";

/* Página 404 del sitio, con la misma identidad que el resto (marfil, azul marino, burdeos). Con `output: export` se
   genera como 404.html, que GitHub Pages y Vercel sirven cuando una dirección no existe. */
function Contenido() {
  const { ui } = useSite();
  return (
    <main id="contenido" className="grid min-h-dvh place-items-center bg-ivory px-4 py-16">
      <div className="plate w-full max-w-2xl">
        <Error404 rotulo={ui.error404} titulo={ui.paginaNoEncontrada} texto={ui.paginaNoEncontradaTexto}>
          <a href={withBasePath("/")} className="btn btn-primary">
            {ui.volverInicio}
          </a>
        </Error404>
      </div>
    </main>
  );
}

export default function NotFound() {
  return (
    <LanguageProvider>
      <Contenido />
    </LanguageProvider>
  );
}
