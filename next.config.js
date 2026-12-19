/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 512, 640, 768, 1024, 1280, 1920],
    imageSizes: [56, 96, 112, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Sin el encabezado "X-Powered-By: Next.js"
  poweredByHeader: false,
  // Mismos encabezados de seguridad que el portfolio de Bellido: sin rastreo de tipo de archivo, referer recortado
  // a otros sitios, nadie puede meter el sitio en un iframe ajeno y sin acceso a cámara, micrófono ni ubicación.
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
