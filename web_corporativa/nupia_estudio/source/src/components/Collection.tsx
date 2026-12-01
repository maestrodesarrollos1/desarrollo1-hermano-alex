import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Maximize2 } from "lucide-react";
import { designs } from "../data/designs";
import { templateArchive } from "../data/templateArchive";
import FullscreenPreview from "./FullscreenPreview";

type Props = { onChoose: (design: string) => void };
const included = [
  ["Portada e historia", "Cuenta atrás y agenda", "Preguntas frecuentes", "Una ronda de revisión"],
  ["Todo lo esencial", "Historia y fotografías", "Confirmación de asistencia", "Diseño de la colección"],
  ["Apertura para vuestra pareja", "Dirección visual ampliada", "Álbum y mensajes", "Tres rondas de revisión"],
];
export default function Collection({ onChoose }: Props) {
  const [selected, setSelected] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [stylePickerOpen, setStylePickerOpen] = useState(false);
  const [styleId, setStyleId] = useState("");
  const design = designs[selected];
  const style = templateArchive.find(item => item.id === styleId);
  const previewTitle = style ? `${design.title} · ${style.title}` : design.title;
  const selectedPreviewUrl = style ? `${style.previewUrl}?modelo=${design.id}` : design.previewUrl;
  const choose = () => {
    onChoose(previewTitle);
    requestAnimationFrame(() => {
      document.getElementById("contacto")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      document.getElementById("contact-names")?.focus({ preventScroll: true });
    });
  };
  return <section id="coleccion" className="collection" aria-labelledby="collection-title">
    <div className="collection__intro brand-shell">
      <p className="brand-index">02 / LA COLECCIÓN NUPIA</p>
      <h2 id="collection-title">Vuestra invitación.<br /><em>A vuestra manera.</em></h2>
      <p>Elegid un nivel, descubrid qué incluye y abrid su ejemplo a pantalla completa. Así de sencillo.</p>
    </div>
    <div className="brand-shell experience-picker" role="group" aria-label="Elegir nivel de invitación">
      {designs.map((item, index) => <button key={item.id} type="button" className="experience-option" aria-pressed={selected === index} aria-controls="selected-experience" onClick={() => setSelected(index)}>
        <span className="experience-option__top"><span>0{index + 1} / NIVEL</span><span className="experience-option__status">{selected === index ? <><Check /> Seleccionado</> : "Ver nivel"}</span></span>
        <span className="experience-option__name">{item.title}</span>
        <span className="experience-option__price">{item.price}</span>
      </button>)}
    </div>
    <div id="selected-experience" className="brand-shell experience-detail">
      <div key={design.id} className="experience-copy" aria-live="polite" aria-atomic="true">
        <p className="brand-index">VUESTRO NIVEL / 0{selected + 1}</p>
        <h3>{design.title}</h3>
        <p className="experience-description">{design.description}</p>
        <div className="experience-style">
          <button className="text-link" type="button" aria-expanded={stylePickerOpen} aria-controls="experience-style-picker" onClick={() => setStylePickerOpen(!stylePickerOpen)}>{style ? `Estilo: ${style.title}` : "Elegir estilo de invitación"}<ChevronDown aria-hidden="true" /></button>
          {stylePickerOpen && <div id="experience-style-picker" className="experience-style__picker">
            <label htmlFor="invitation-style">¿Qué colección os gusta para {design.title.replace("Nupia ", "")}?</label>
            <select id="invitation-style" value={styleId} onChange={event => setStyleId(event.target.value)}><option value="">Nos dejamos aconsejar</option>{templateArchive.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
            <a href="/plantillas/" className="text-link">Explorar los estilos <ArrowUpRight aria-hidden="true" /></a>
          </div>}
        </div>
        <div className="experience-includes"><h4>Qué incluye</h4><ul>{included[selected].map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></div>
        <p className="experience-note">{design.detail}</p>
        <p className="experience-price">{design.price}</p>
        <button type="button" className="dark-button" onClick={choose}>Elegir {design.title.replace("Nupia ", "")} <ArrowUpRight aria-hidden="true" /></button>
      </div>
      <div className="experience-preview">
        <div className="preview-browser-bar"><span className="preview-browser-dots" aria-hidden="true">● ● ●</span><span>VISTA PREVIA / {previewTitle}</span></div>
        <button className="preview-snapshot" type="button" onClick={() => setPreviewOpen(true)} aria-label={`Ver ${previewTitle} a pantalla completa`}>
          <img key={`${design.id}-${styleId}`} src={style?.image ?? `/images/previews/${design.id}.webp`} alt={`Vista previa de la web de ejemplo ${previewTitle}`} width={1440} height={1000} loading="lazy" />
          <span className="preview-snapshot__action"><Maximize2 aria-hidden="true" /> Ver a pantalla completa</span>
        </button>
        <p className="preview-caption">Una boda de ejemplo. Abridla para explorar cada detalle.</p>
      </div>
    </div>
    <div className="brand-shell collection-browse"><div><p className="brand-index">ENCONTRAD VUESTRO ESTILO</p><p>Un nivel, muchas formas de contar vuestra historia.</p></div><a className="dark-button" href="/plantillas/">Ver todas las colecciones <ArrowUpRight aria-hidden="true" /></a></div>
    <FullscreenPreview open={previewOpen} onClose={() => setPreviewOpen(false)} title={previewTitle} url={selectedPreviewUrl} />
  </section>;
}
