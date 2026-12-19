# Ana Cecilia Aragonés · Portfolio profesional

Sitio personal de Ana Cecilia Aragonés, estudiante de Abogacía (UBA) con orientación en Derecho Privado y vocación por el Derecho Civil. Tiene un lenguaje visual clásico e institucional: tipografía con serifa, azul marino, borgoña y marfil, filetes dobles y ornamentos de grabado. Texto en primera persona y en español formal rioplatense.

Stack: Next.js 14 (App Router), TypeScript, Tailwind CSS y Framer Motion. Es el mismo stack que el portfolio de Matías Bellido.

## Correrlo

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # el build de producción también lo corre
npm run lint
npm run build && npm start
```

## Cómo actualizar el contenido

**Todo el texto vive en un solo archivo: [`content/site.ts`](content/site.ts).** Los componentes no tienen texto propio. Cada bloque del archivo se llama como la sección de la página.

| Quiero cambiar… | Dónde |
|---|---|
| Nombre, título, descripción de la pestaña y de las vistas previas | `nombre`, `titulo`, `meta` |
| Menú | `nav` |
| Portada (rótulo, frase, los dos pilares) | `portada` |
| Mi presentación (los tres párrafos) y la foto | `presentacion` |
| Las cuatro estaciones del recorrido con scroll | `recorrido.estaciones` |
| Estudios, certificaciones, idiomas | `formacion` |
| Áreas de interés | `areas` |
| Experiencia y prácticas (agregar o sacar entradas) | `experiencia.items` |
| Habilidades | `habilidades` |
| Correo, LinkedIn, ubicación, disponibilidad, teléfono | `contacto` |
| Avisos del pie | `pie` |
| Apagar la intro del sello | `intro: false` |

- **Foto:** reemplazar `public/ana.jpg` (cuadrada, ≥ 1000 px; se recorta en 4:5). Para usar otro archivo, cambiar `presentacion.foto`. Con `null` se muestra el sello.
- **Experiencia:** con la lista vacía la sección desaparece y las demás se renumeran solas (Título I, II, III…).
- **Teléfono:** su perfil de LinkedIn lista uno, pero **no se publica por defecto**. Para mostrarlo, escribirlo en `contacto.telefono`.
- **Logos de la UBA y del colegio:** `public/logos/uba.png` y `public/logos/stj.png` (PNG transparente). Se enlazan desde `formacion.estudios[].logo`.
- **Logos de la experiencia:** `public/logos/bellido.png`, `bluestar.png` (el oficial de Blue Star Group), `consultorio.png` (genérico, el consultorio no tiene uno propio: lo redibuja `node scripts/logos-genericos.mjs`) y `escudo-ar.png` (Escudo de la Nación Argentina, dominio público). Se enlazan desde `experiencia.items[].logo`.
- **Correo:** se copia al portapapeles con un clic (`components/CopiarEmail.tsx`), tanto en Contacto como en el pie; no abre el cliente de correo del dispositivo, porque no todo el que lo vea tiene uno configurado ahí.
- **El Hero (portada) nunca saca del sitio:** su único botón (**Contactar**) baja a la sección Contacto; los botones que sí llevan afuera (Gmail, LinkedIn) viven solo ahí, el único lugar pensado para eso.

### Datos pendientes

Lo que el perfil no dice quedó escrito como `[[Completar: …]]` y la página lo muestra con un recuadro punteado, para que no pase por dato real. Para ver cuáles faltan:

```bash
npm run pendientes
```

Al reemplazar el texto (sin los corchetes dobles), el recuadro desaparece solo. Los pendientes actuales son las materias cursadas del área civil, las distinciones académicas y la disponibilidad horaria.

### Las escenas del recorrido

El recorrido con scroll (entre Presentación y Formación) usa el motor [scroll-world](https://github.com/oso95/scroll-world) en su modo de capas: cada escena es un dibujo en dos imágenes transparentes (`escena-N-base.webp` y `escena-N-float.webp`, más sus versiones `-m` para celular) y la cámara se zambulle por un punto de la escena saliente hacia la que entra. `node scripts/escenas.mjs` dibuja las cuatro escenas (línea en SVG, pasadas a WebP) y escribe `content/recorrido.json` con la geometría exacta (ventana de cada imagen, punto de cámara, zoom, profundidad del paralaje). Para cambiar un dibujo, los colores o dónde entra la cámara, se edita ese script y se vuelve a correr; el texto de cada estación sigue viviendo en `content/site.ts` (`recorrido.estaciones`).

### La firma de la portada

El nombre de la portada no es texto renderizado por la tipografía del navegador: es UN solo trazo, el contorno que dibuja Pinyon Script para el nombre completo en una línea (`content/firma.json`). Las letras comparten línea de base, tamaño y espaciado natural de la fuente, así que no hace falta ningún ajuste por palabra. Se "escribe" de izquierda a derecha con una máscara de degradé (borde suave, inclinado 102° como la letra) cuyo corte se anima con una variable registrada (`@property --barrido`, ver `.firma-tinta` en `app/globals.css`); después la rúbrica traza el subrayado de borde a borde del nombre. `node scripts/firma.mjs` lee el nombre desde `site.nombre` y regenera el archivo; si el nombre cambia, correrlo y volver a mirar el resultado (el tamaño de letra se calcula solo a partir del ancho del trazo).

## Estructura

```
content/site.ts        Todo el texto y los datos (único archivo a editar)
content/firma.json      Contorno del nombre completo (lo escribe scripts/firma.mjs)
content/recorrido.json  Geometría de las escenas del recorrido (lo escribe scripts/escenas.mjs)
app/                   Página, metadatos, estilos globales (tokens y animaciones), ícono
components/            Una pieza por sección + Header, Footer, Seal (sello), Ornament,
                         CopiarEmail (copia el correo al portapapeles), SectionStepper (flechas)
lib/scroll-world/      Motor del recorrido (scroll-world, MIT) con su LICENSE
lib/estacionesPuente.ts Conecta SectionStepper con el recorrido: las flechas avanzan estación por
                         estación mientras se está adentro, no se saltan ninguna
lib/site.ts            Dominio público del sitio (variable NEXT_PUBLIC_SITE_URL)
public/                Foto, logos, escenas del recorrido
scripts/               pendientes.mjs (datos a completar), escenas.mjs (dibuja el recorrido),
                         firma.mjs (traza la firma), logos-genericos.mjs (logo del consultorio)
```

## Diseño

- **Paleta 60-30-10:** marfil y pergamino (fondo), azul marino (estructura), borgoña (la acción). Variables en `app/globals.css`.
- **Tipografía:** Cormorant Garamond (títulos) y Libre Baskerville (texto), las dos con licencia SIL OFL y servidas desde el propio sitio. La firma de la portada usa además Pinyon Script (OFL), solo para el nombre.
- **Escala fija:** espaciado en múltiplos de 4 px, tipografía de 12 a 64 px, dos radios (2 px y píldora).
- **Movimiento:** la firma se escribe de izquierda a derecha como un solo trazo, filetes que se trazan, numerales y escudos que se estampan, foto que se revela de sepia al color, y un recorrido en capas (con paralaje) que avanza con el scroll. Nada de esto retrasa el contenido esencial (la bajada de la portada decide el LCP y aparece rápido, en paralelo con la firma, no después). Todo respeta «reducir movimiento» y el sitio se ve completo y sólido sin JavaScript.
- **Navegación con flechas:** ↓/→ avanzan de sección en sección (y un clic en el fondo vacío hace lo mismo); adentro del recorrido, van estación por estación, para no saltearse ninguna. A propósito no se anuncia en la página: es para quien la descubre.
- **Accesibilidad:** HTML semántico, enlace para saltar al contenido, foco visible (y nunca alcanzable por Tab mientras está animándose a invisible), objetivos táctiles ≥ 24 px, menú operable con teclado, contraste AA. Auditado con axe (WCAG 2.1 AA + mejores prácticas, 0 violaciones).

## Privacidad y avisos

El sitio no usa cookies, formularios ni herramientas de seguimiento, así que no hay nada que consentir ni que borrar. Las tipografías se sirven desde el propio dominio. El pie aclara que el sitio no constituye asesoramiento jurídico ni oferta de servicios profesionales.

## Publicación

Pensado para Vercel (importar el repositorio; no necesita variables). Para un dominio propio, definir `NEXT_PUBLIC_SITE_URL` (se usa en el canonical y en el mapa del sitio).

## Créditos y licencias

- Motor del recorrido: [scroll-world](https://github.com/oso95/scroll-world), licencia MIT (ver `lib/scroll-world/LICENSE`).
- Tipografías: Cormorant Garamond, Libre Baskerville y Pinyon Script, SIL Open Font License.
- Sello de la Universidad de Buenos Aires: obra de dominio público (Wikimedia Commons). Escudo del Colegio Santa Teresa de Jesús, y logos de LinkedIn y Gmail: marcas de sus titulares, usadas solo para identificar el destino de cada enlace.
- Ilustraciones del recorrido y sello monograma: dibujos propios de este proyecto.

© 2026 Ana Cecilia Aragonés. Todos los derechos reservados.
