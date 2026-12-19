import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import Seal from "./Seal";
import CurriculumVitae, { IconoCV } from "./CurriculumVitae";
import { esPendiente } from "./Rich";
import { romano } from "@/lib/util";
import linkedinLogo from "@/public/logos/linkedin.png";
import gmailLogo from "@/public/logos/gmail.png";

type Item = { id: string; label: string };

/* Pie en tres columnas, cada una con un título en versalitas: quién soy, las secciones (con su numeral romano) y cómo
   contactarme. Debajo del filete doble, una sola fila con el aviso legal, la privacidad y el regreso al inicio. En el
   celular todo va apilado y alineado a la izquierda, igual que desde 768 px (en el contacto, con pantalla táctil, se
   ve el dato real directo). El aviso dice lo que corresponde a una estudiante de Abogacía: no es asesoramiento
   jurídico y qué datos recoge el sitio (ninguno). */
export default function Footer({ nav }: { nav: Item[] }) {
  const { nombre, titulo, pie, contacto, cv } = site;
  const emailListo = !esPendiente(contacto.email);
  const linkedinCorto = contacto.linkedin.replace("https://www.", "").replace(/\/$/, "");
  /* Gmail web (no mailto:) para no depender de que el dispositivo tenga un cliente de correo configurado: mismo
     mecanismo que el botón "Gmail" de Contacto.tsx. Acá, además, el cuerpo viene redactado: quien escribe solo
     completa el motivo entre corchetes y firma, así baja la fricción de arrancar desde cero. */
  const asuntoCorreo = "Consulta profesional – portfolio";
  const cuerpoCorreo = [
    "Hola Ana,",
    "",
    "La contacto luego de ver su portfolio. Me interesa conversar sobre [una propuesta laboral / una consulta / un proyecto] vinculado a Derecho Civil.",
    "",
    "Quedo atenta a su respuesta para coordinar una llamada o una reunión breve.",
    "",
    "Saludos cordiales,",
  ].join("\n");
  const gmailFooter = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contacto.email)}&su=${encodeURIComponent(asuntoCorreo)}&body=${encodeURIComponent(cuerpoCorreo)}`;
  /* El subrayado va solo en el texto (clase "sub"), no en el numeral ni en el logo */
  const vinculo = "group inline-flex items-center gap-3 py-1 text-ivory/85 transition-colors duration-[220ms] can-hover:hover:text-ivory";
  const sub = "underline decoration-ivory/25 underline-offset-4 transition-colors duration-[220ms] can-hover:group-hover:decoration-ivory";

  return (
    <footer className="on-dark engraved bg-navy-deep text-ivory/85">
      <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-12">
        <div className="grid justify-items-start gap-12 text-left md:grid-cols-[1.25fr_1fr_1fr] md:justify-items-stretch md:gap-12">
          <div>
            <Seal variant="mini" statico className="h-14 w-14 text-ivory" />
            <p className="display mt-5 text-3xl">{nombre}</p>
            <p className="eyebrow mt-2">{titulo}</p>
          </div>

          <nav aria-label="Secciones del sitio">
            <h2 className="eyebrow border-b border-ivory/20 pb-3">Secciones</h2>
            <ul className="mt-4 space-y-1">
              {nav.map((n, i) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={vinculo}>
                    <span aria-hidden="true" className="display w-8 text-left text-ivory/60">
                      {romano(i + 1)}.
                    </span>
                    <span className={sub}>{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow border-b border-ivory/20 pb-3">Contacto</h2>
            <ul className="mt-4 space-y-1">
              {emailListo && (
                <li>
                  <a href={gmailFooter} target="_blank" rel="noopener noreferrer" className={`${vinculo} swap-row`}>
                    <Image src={gmailLogo} alt="" width={20} height={20} className="h-5 w-5 shrink-0" />
                    <span className="swap">
                      <span className="swap__out">Correo electrónico</span>
                      <span className="swap__in">{contacto.email}</span>
                    </span>
                    <span className="sr-only">(se abre Gmail en una pestaña nueva, con un mensaje ya redactado)</span>
                  </a>
                </li>
              )}
              <li>
                <a href={contacto.linkedin} target="_blank" rel="noopener noreferrer" className={`${vinculo} swap-row`}>
                  <Image src={linkedinLogo} alt="" width={20} height={20} className="h-5 w-5 shrink-0" />
                  <span className="swap">
                    <span className="swap__out">LinkedIn</span>
                    <span className="swap__in">{linkedinCorto}</span>
                  </span>
                  <span className="sr-only">(se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                {/* Abre el Curriculum Vitae en una ventana, sin salir de la página */}
                <CurriculumVitae className={`${vinculo} swap-row`}>
                  <IconoCV />
                  <span className="swap">
                    <span className="swap__out">{cv.rotulo}</span>
                    <span className="swap__in">{cv.revelar}</span>
                  </span>
                </CurriculumVitae>
              </li>
            </ul>
          </div>
        </div>

        <hr className="rule-double mt-12" />

        <div className="mt-8 grid gap-6 text-left text-sm md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="space-y-2">
            <p className="max-w-[68ch]">{pie.aviso}</p>
            <p className="max-w-[68ch]">{pie.privacidad}</p>
          </div>
          <a
            href="#inicio"
            className="inline-flex min-h-12 items-center gap-2 text-xs uppercase tracking-[0.18em] text-ivory/85 transition-colors duration-[220ms] can-hover:hover:text-ivory"
          >
            <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" /> {pie.volver}
          </a>
        </div>

        <p className="mt-8 text-left text-xs text-ivory/70">
          © {new Date().getFullYear()} {nombre}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
