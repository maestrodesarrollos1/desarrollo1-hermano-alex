import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { useCookiePreferences } from "../data/cookiePreferences";

type Props = { open: boolean; onClose: () => void; title: string; url: string };
export default function FullscreenPreview({ open, onClose, title, url }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const [loadedUrl, setLoadedUrl] = useState("");
  const { choice, choose } = useCookiePreferences();
  const isExternal = new URL(url, window.location.origin).hostname !== window.location.hostname;
  const canLoad = !isExternal || choice === "accepted";
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const modal = dialog.current;
    document.body.style.overflow = "hidden";
    modal?.showModal();
    return () => {
      modal?.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open]);
  return <dialog ref={dialog} className="fullscreen-preview" aria-labelledby={headingId} onCancel={event => { event.preventDefault(); onClose(); }}>
    {open && <div className="fullscreen-preview__layout">
      <header className="fullscreen-preview__toolbar">
        <div><p className="brand-index">EXPLORAR LA INVITACIÓN</p><h2 id={headingId}>{title}</h2></div>
        <button type="button" className="preview-close" autoFocus onClick={onClose}><X aria-hidden="true" /><span>Cerrar vista previa</span></button>
      </header>
      <div className="fullscreen-preview__canvas">
        {canLoad ? <>
          {loadedUrl !== url && <p className="preview-loading" role="status">Cargando la invitación…</p>}
          <iframe key={url} src={url} title={`Vista completa de ${title}`} onLoad={() => setLoadedUrl(url)} />
        </> : <div className="preview-consent"><h3>Una invitación externa</h3><p>Esta web puede usar sus propias cookies. Podéis aceptar para verla aquí o abrirla directamente en otra pestaña.</p><button className="dark-button" type="button" onClick={() => choose("accepted")}>Aceptar y cargar invitación</button><a className="text-link" href={url} target="_blank" rel="noreferrer">Abrir sin cargarla aquí <ArrowUpRight aria-hidden="true" /></a><a href="/politica-de-cookies" target="_blank" rel="noreferrer">Consultar la política de cookies</a></div>}
      </div>
      <footer className="fullscreen-preview__footer"><span>Explorad la web y volved cuando queráis.</span><a href={url} target="_blank" rel="noreferrer">Abrir en otra pestaña <ArrowUpRight aria-hidden="true" /></a></footer>
    </div>}
  </dialog>;
}
