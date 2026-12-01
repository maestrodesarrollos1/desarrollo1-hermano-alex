import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useCookiePreferences } from "../data/cookiePreferences";

export default function BrandClosing() {
  const { openPreferences } = useCookiePreferences();
  return <footer className="site-footer">
    <div className="site-footer__main brand-shell">
      <div className="site-footer__brand"><a href="/#inicio" className="site-footer__logo">NUPIA</a><p>Invitaciones de boda digitales.<br />Diseñadas para contar vuestra historia.</p><a className="text-link" href="mailto:nupiaproject@gmail.com">nupiaproject@gmail.com <ArrowUpRight aria-hidden="true" /></a></div>
      <nav aria-label="Explorar Nupia"><h2>Descubrid Nupia</h2><a href="/#coleccion">Diseños y precios</a><a href="/#ejemplos">Nuestros clientes</a><a href="/plantillas">Colección de invitaciones</a><a href="/#contacto">Contadnos vuestra idea</a></nav>
      <nav aria-label="Información legal"><h2>Información</h2><a href="/aviso-legal">Aviso legal</a><a href="/politica-de-privacidad">Política de privacidad</a><a href="/politica-de-cookies">Política de cookies</a><a href="/condiciones-de-uso">Condiciones de uso</a><button type="button" onClick={openPreferences}>Configurar cookies</button></nav>
    </div>
    <div className="site-footer__bottom brand-shell"><span>© {new Date().getFullYear()} Nupia · Estudio digital de bodas</span><a href="/#inicio">Volver al inicio <ArrowUp aria-hidden="true" /></a></div>
  </footer>;
}
