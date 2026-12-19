import Seal from "./Seal";

/* Intro de marca (regla de Matías: toda web arranca con el logo en movimiento). Es un componente de servidor sin
   JavaScript propio: el estado lo decide el script del <head> (app/layout.tsx), que agrega la clase "intro" a <html>
   una vez por sesión y solo sin "reducir movimiento". Sin esa clase, el CSS lo deja en display: none. */
export default function SealIntro() {
  return (
    <div className="seal-intro" aria-hidden="true">
      <Seal id="sello-intro" />
    </div>
  );
}
