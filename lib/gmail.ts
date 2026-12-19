/* Enlace que abre Gmail web con un correo nuevo ya redactado (destinatario, asunto y cuerpo), en lugar de `mailto:`:
   no todo el que visita el sitio tiene un cliente de correo configurado. Un solo armado para todos los botones de
   Gmail (pie y Contacto), así el mensaje es siempre el mismo (content/site.ts → ui.correoAsunto y ui.correoCuerpo). */
export function gmailUrl(email: string, asunto: string, cuerpo: string[]): string {
  const q = new URLSearchParams({ view: "cm", fs: "1", to: email, su: asunto, body: cuerpo.join("\n") });
  /* URLSearchParams escribe los espacios como "+", que Gmail muestra tal cual en el cuerpo: se pasan a %20 */
  return `https://mail.google.com/mail/?${q.toString().replace(/\+/g, "%20")}`;
}
