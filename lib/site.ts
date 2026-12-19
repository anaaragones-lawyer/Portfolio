/* Dominio público del sitio, usado por metadataBase, canonical, robots y sitemap.
   Orden: NEXT_PUBLIC_SITE_URL (si se configura un dominio propio) → el dominio de producción que Vercel entrega
   en el build → localhost. Así no hay un dominio escrito a mano que pueda quedar mal. */
export const SITE_URL: string =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
