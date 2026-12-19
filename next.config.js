/* GitHub Pages sirve el sitio bajo /<repo>, no en la raíz del dominio: en ese build, el workflow
   pasa NEXT_PUBLIC_BASE_PATH="/anaaragones" para que Next.js anteponga esa ruta a cada asset. En
   local (npm run dev/build) queda vacía y el sitio sigue sirviéndose desde la raíz. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  // Un host estático como GitHub Pages no reescribe "/ruta" a "/ruta/index.html": sin esto, entrar
  // directo a una sub-ruta (no la portada) da 404.
  trailingSlash: true,
  images: {
    // Reemplaza "unoptimized: true": ese modo no antepone basePath a los <img> de next/image (sí
    // lo hace a JS/CSS), así que en GitHub Pages las fotos y logos no cargaban. Este loader hace lo
    // mismo que "unoptimized" (ningún reescalado real: no hay servidor de optimización en un host
    // estático) pero sí agrega el prefijo.
    loader: "custom",
    loaderFile: "./lib/imageLoader.js",
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 512, 640, 768, 1024, 1280, 1920],
    imageSizes: [56, 96, 112, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Sin el encabezado "X-Powered-By: Next.js"
  poweredByHeader: false,
  // Mismos encabezados de seguridad que el portfolio de Bellido: sin rastreo de tipo de archivo, referer recortado
  // a otros sitios, nadie puede meter el sitio en un iframe ajeno y sin acceso a cámara, micrófono ni ubicación.
  // Con "output: export" Next.js no los puede aplicar (un host estático como GitHub Pages no corre su servidor):
  // quedan listos para cuando el sitio se sirva desde algo que sí ejecute Next.js (p. ej. Vercel, sin export).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
