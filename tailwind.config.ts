import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/* Los colores salen de variables CSS en canales RGB ("247 242 232") para que funcionen las opacidades
   (bg-navy/20). Los valores viven en app/globals.css. Paleta: marfil (60 %), azul marino (30 %), borgoña (10 %,
   el color de la acción) y carbón para el texto. */
const color = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    /* Escala tipográfica fija (visual-design-system): 12, 14, 16, 20, 24, 32, 48, 64 px */
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1.5" }],
      sm: ["0.875rem", { lineHeight: "1.6" }],
      base: ["1rem", { lineHeight: "1.75" }],
      xl: ["1.25rem", { lineHeight: "1.6" }],
      "2xl": ["1.5rem", { lineHeight: "1.35" }],
      "3xl": ["2rem", { lineHeight: "1.2" }],
      "5xl": ["3rem", { lineHeight: "1.05" }],
      "6xl": ["4rem", { lineHeight: "1" }],
      /* Solo para la firma de la portada: la letra inglesa es de ojo chico y necesita más cuerpo */
      "7xl": ["5rem", { lineHeight: "1.05" }],
    },
    /* Dos radios: 2 px (placas, recuadros) y círculo/píldora (botones y sellos) */
    borderRadius: { none: "0", DEFAULT: "2px", full: "9999px" },
    extend: {
      colors: {
        ivory: color("ivory"),
        parchment: color("parchment"),
        paper: color("paper"),
        ink: color("ink"),
        "ink-soft": color("ink-soft"),
        "ink-muted": color("ink-muted"),
        navy: color("navy"),
        "navy-deep": color("navy-deep"),
        burgundy: color("burgundy"),
        "burgundy-deep": color("burgundy-deep"),
      },
      /* Dos familias: títulos en Cormorant Garamond y texto en Libre Baskerville (ambas con licencia libre OFL) */
      fontFamily: {
        display: ["var(--font-display)", "Garamond", "Georgia", "serif"],
        body: ["var(--font-body)", "Baskerville", "Georgia", "serif"],
        script: ["var(--font-script)", "Snell Roundhand", "cursive"],
      },
      transitionTimingFunction: { classic: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [
    /* can-hover: solo con mouse; en el celular un toque deja el :hover pegado */
    plugin(({ addVariant }) => {
      addVariant("can-hover", "@media (hover: hover) and (pointer: fine)");
    }),
  ],
};

export default config;
