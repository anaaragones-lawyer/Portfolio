import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Libre_Baskerville, Pinyon_Script } from "next/font/google";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

/* Dos familias de texto, las dos con licencia libre (SIL OFL) y servidas desde el propio sitio por next/font (el visitante no
   le pide nada a Google): Cormorant Garamond para títulos y Libre Baskerville para el texto. */
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

/* La firma de la portada: una letra inglesa de grabado, solo para el nombre (la única excepción a las dos familias) */
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14213D",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: site.meta.titulo,
  description: site.meta.descripcion,
  authors: [{ name: site.nombre }],
  openGraph: {
    title: site.meta.titulo,
    description: site.meta.descripcion,
    url: "/",
    siteName: site.nombre,
    locale: "es_AR",
    type: "profile",
  },
  twitter: { card: "summary", title: site.meta.titulo, description: site.meta.descripcion },
};

/* Script de arranque (antes del primer paint). Sin barras invertidas a propósito (ver errores-de-claude-code).
   - "js": activa las entradas por scroll; sin JS, todo se ve.
   - "intro": una vez por sesión, solo sin "reducir movimiento". ?intro en la URL la repite. Un clic, toque, tecla o
     rueda la saltan (intro-x).
   - A los 3 s, si el observador de entradas no arrancó, se muestra todo (reveal-all). */
const BOOT = `try{var d=document.documentElement,c=d.classList;c.add("js");if(${site.intro}&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(!sessionStorage.getItem("intro-vista")||location.search.indexOf("intro")>-1)){sessionStorage.setItem("intro-vista","1");c.add("intro");var S=function(){c.add("intro-x")};["pointerdown","keydown","wheel","touchstart"].forEach(function(e){addEventListener(e,S,{once:true,passive:true})})}setTimeout(function(){c.contains("reveal-ready")||c.add("reveal-all")},3000)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.lang} className={`${display.variable} ${body.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
