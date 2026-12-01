import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { business, legalPages } from "../data/legal";
import { useCookiePreferences } from "../data/cookiePreferences";

export default function LegalPage({ path }: { path: string }) {
  const page = legalPages[path];
  const { openPreferences } = useCookiePreferences();
  useEffect(() => {
    document.title = `${page.title} · Nupia`;
  }, [page.title]);
  return <main className="legal-page brand-shell" id="contenido">
    <a className="text-link" href="/"><ArrowLeft aria-hidden="true" /> Volver al inicio</a>
    <header><p className="brand-index">NUPIA / INFORMACIÓN LEGAL</p><h1>{page.title}</h1><p>Última actualización: 1 de diciembre de 2026</p></header>
    {(path === "/aviso-legal" || path === "/politica-de-privacidad") && <aside className="legal-identity" aria-label="Datos del titular"><dl><div><dt>Marca</dt><dd>{business.brand}</dd></div><div><dt>Titular</dt><dd>{business.owner}</dd></div><div><dt>NIF / CIF</dt><dd>{business.taxId}</dd></div><div><dt>Domicilio</dt><dd>{business.address}</dd></div><div><dt>Contacto</dt><dd><a href={`mailto:${business.email}`}>{business.email}</a></dd></div></dl></aside>}
    {page.sections.map(section => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
    {path === "/politica-de-cookies" && <div className="legal-resources"><button type="button" className="dark-button" onClick={openPreferences}>Configurar cookies</button><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noreferrer">Cookies en Chrome</a><a href="https://support.mozilla.org/es/kb/Borrar%20cookies" target="_blank" rel="noreferrer">Cookies en Firefox</a><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noreferrer">Cookies en Edge</a></div>}
    {path === "/politica-de-privacidad" && <p><a className="text-link" href="https://www.aepd.es/" target="_blank" rel="noreferrer">Agencia Española de Protección de Datos</a></p>}
    <nav className="legal-page__nav" aria-label="Páginas legales">{Object.entries(legalPages).map(([url, entry]) => <a href={url} key={url} aria-current={url === path ? "page" : undefined}>{entry.title}</a>)}</nav>
  </main>;
}
