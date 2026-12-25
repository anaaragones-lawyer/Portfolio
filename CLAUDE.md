# CLAUDE.md — anaaragones

Portfolio profesional de Ana Cecilia Aragonés (estudiante de Abogacía, UBA). Next.js 14 App Router, TypeScript, Tailwind, Framer Motion. Mismo stack y mismas convenciones que el portfolio de Matías Bellido.

## Memoria del proyecto: el vault de Obsidian
El vault de Matías es la memoria persistente de este repo (su ubicación está en el CLAUDE.md global de Matías). Antes de trabajar acá, leé:
- `proyectos/anaaragones.md`: decisiones, convenciones y registro del repo. Al terminar algo relevante, agregá una entrada fechada en "🗒️ Registro" (nunca borres las anteriores).
- `aprendizajes/buenas-practicas.md` y `aprendizajes/errores-de-claude-code.md`.
- Reglas web: `reutilizable/legal-ux-master-guidelines.md`, `reutilizable/visual-design-system.md`.
- Receta de este diseño: `reutilizable/receta-portfolio-clasico-legal.md`.

## Comandos
- `npm run dev`. No corras `npm run build` con un `next dev` vivo: se pisan en `.next`.
- `npm run typecheck`, `npm run lint`, `npm run pendientes` (lista los `[[Completar: …]]` que faltan).
- `node scripts/firma.mjs`: regenera el trazo de la firma (`content/firma.json`) si cambia `site.nombre`.
- El CV vive en `public/Ana_Aragones_CV.pdf` y se configura en `site.cv` (`content/site.ts`): botón «Curriculum Vitae» en el pie y «Ver CV» en Contacto, los dos abren `components/CurriculumVitae.tsx`. Para actualizarlo, reemplazar el PDF con el mismo nombre.

## Convenciones
- **Todo el texto vive en `content/site.ts`**; los componentes no llevan texto propio. Un dato que no figura en el perfil de Ana se escribe `[[Completar: …]]`: nunca se inventa.
- Texto en **primera persona**, español rioplatense formal (se trata de «usted» al visitante), con **tono seguro y declarativo**: verbos activos en primera persona ("gestioné", "resolví", "analicé"), nunca hedging pasivo ("estoy abierta a", "busco ver si"). Firme sin inflar: nunca se agrega un título, un logro o una cifra que Ana no haya dado. Sin datos de clientes ni de causas (secreto profesional).
- Tres reglas visuales: paleta 60-30-10 (marfil, azul marino, borgoña), escala fija de espaciado y tipografía, dos radios (2 px y píldora). Cormorant Garamond y Libre Baskerville; Pinyon Script solo para la firma de la portada (como un único trazo del nombre completo, no como texto de CSS: ver `scripts/firma.mjs`; se anima con un velo del color de la placa que se corre con `transform`, sin ajustes manuales por palabra).
- Los botones de apps llevan el logo PNG entero, sin fondo blanco (`public/logos/`).
- **El Hero (portada) nunca lleva un botón que saque del sitio**: ahí solo va el CTA interno ("Contactar", ancla a `#contacto`). Los botones externos (Gmail, LinkedIn) van únicamente en la sección Contacto y en el pie.
- En Contacto, el correo se copia al portapapeles con un clic (`components/CopiarEmail.tsx`), no abre `mailto:` directo: no todo el que lo vea tiene un cliente de correo configurado en ese dispositivo. El botón «Correo electrónico» del pie y el botón «Gmail» de Contacto, en cambio, abren Gmail web (`mail.google.com/mail/?view=cm`, no `mailto:`) con el mismo asunto y cuerpo ya redactados (`ui.correoAsunto` y `ui.correoCuerpo`), para bajar la fricción de quien sí usa Gmail. **Todo botón de Gmail nuevo arma su enlace con `gmailUrl()` (`lib/gmail.ts`)**: así el mensaje es siempre el mismo.
- Certificaciones (`formacion.certificaciones` en `content/site.ts`): cada una lleva el botón «Ver certificado» (`components/CertificadoPreview.tsx`), que abre una vista previa. Los archivos van en `public/Certificaciones/` (la carpeta se escribe con esa mayúscula: en Pages y Vercel las rutas distinguen mayúsculas). Si el archivo no existe, la ventana muestra el 404 de la marca (`components/Error404.tsx`, el mismo de `app/not-found.tsx`); al subirlo con el nombre que figura en `archivo`, se ve solo. Falta cargar `Debate y Argumentacion Juridica - UBA.jpg` (Programa de Debate y Argumentación Jurídica, UBA); si es PDF, cambiar la extensión en `archivo` (ES y EN lo comparten).
- Entradas por scroll: `data-reveal` + un solo `RevealObserver`; las animaciones de entrada (`g-*`, `fl-*`) viven en `app/globals.css` y siempre tienen estado final visible sin JS y con «reducir movimiento».
- **El contenido que decide el LCP (la bajada de la portada) nunca espera a una animación decorativa** (la firma, la rúbrica): corre en su propio timeline corto, en paralelo. Antes de alargar o resecuenciar cualquier animación de entrada, medir LCP de nuevo (`perf.cjs`, Playwright + CPU 4×, en `reutilizable/codigo/` o rehacerlo con `PerformanceObserver`).
- El primer render no depende de `useReducedMotion` ni de `matchMedia` (hidratación): se resuelve con CSS.
- Navegación con flechas (`SectionStepper.tsx`): de sección en sección. El Recorrido es una sección más (tarjetas con scroll nativo, sin scroll fijado).
- **Dos idiomas (ES/EN)**: `content/site.ts` (español) y `content/site.en.ts` (inglés, mismo tipo `Site`; solo traduce texto, lo demás lo toma del español). Los componentes leen el contenido con `useSite()` (`components/LanguageProvider.tsx`) y todo rótulo o aria-label sale de `site.ui`. El idioma se guarda en `localStorage`; el botón ES/EN está en el encabezado. Al agregar texto, se escribe en los dos archivos. Las `key` de las listas van por posición (índice), nunca por texto: el texto cambia con el idioma, y una `key` distinta hace que React recree la tarjeta y pierda su estado de entrada (`is-in`); `RevealObserver` además observa con un `MutationObserver` lo que se cree después.
- Tinta de las tarjetas (`components/Tinta.tsx` y `.tinta` en `app/globals.css`; reemplaza al tipeo letra por letra): el texto está siempre, tenue, y un velo del color del fondo se corre con `transform` cuando asoma en pantalla. La tarjeta que lleva tinta se revela con `reveal(orden, "tarjeta")`, que la muestra antes de asomar (`is-near`): así no quedan huecos al scrollear; lo que se estampa o se traza adentro (`g-*`) sigue esperando a `is-in`. Si el texto va sobre un fondo nuevo, ahí se define `--fondo`. `.tinta` no lleva `position: relative`: en Windows le cambia el suavizado al texto.
- Código con barras invertidas: se escribe con Write/Edit, nunca por heredoc.
- El repo es público: nada de rutas personales, tokens ni datos de terceros en código o comentarios. El teléfono de Ana no se publica salvo que lo pida.
