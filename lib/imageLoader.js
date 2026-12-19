/* Loader de next/image para el export estático: con "unoptimized: true" (sin este loader), next/image
   no antepone basePath a sus <img>, a diferencia de los JS/CSS, así que en GitHub Pages las fotos y
   los logos (todas rutas locales, nunca remotas) se iban a la raíz del dominio en vez de /anaaragones
   y no cargaban. Esta función es la única pieza que sí lo hace: no reescala nada (no hay servidor de
   optimización en un host estático), solo agrega el prefijo.
   No puede importar de TypeScript: Next.js carga este archivo tal cual, sin pasarlo por el compilador. */
module.exports = function imageLoader({ src, width }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  // Las imágenes importadas (import logo from "@/public/...") ya llegan con el prefijo (y una barra de más): se
  // normalizan en vez de prefijarlas otra vez.
  const ruta =
    basePath && src.startsWith(`${basePath}/`) ? `${basePath}/${src.slice(basePath.length).replace(/^\/+/, "")}` : `${basePath}${src}`;
  // El ?w= no cambia el archivo (un host estático lo ignora); solo cumple lo que next/image espera de un loader.
  return `${ruta}?w=${width}`;
};
