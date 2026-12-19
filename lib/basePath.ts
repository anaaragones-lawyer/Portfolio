/* El prefijo bajo el que se sirve el sitio (p. ej. "/anaaragones" en GitHub Pages, vacío en local
   y en un dominio propio). `next/image` y `next/link` ya lo aplican solos; esto es para los pocos
   lugares que arman una URL a mano, como el enlace y el iframe del CV en CurriculumVitae.tsx. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
