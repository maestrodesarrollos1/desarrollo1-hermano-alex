import { useState } from "react";
import { ArrowUpRight, Check, Maximize2 } from "lucide-react";
import { designs } from "../data/designs";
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
  const design = designs[selected];
  const choose = () => {
    onChoose(design.title);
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
        <div className="experience-includes"><h4>Qué incluye</h4><ul>{included[selected].map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></div>
        <p className="experience-note">{design.detail}</p>
        <p className="experience-price">{design.price}</p>
        <button type="button" className="dark-button" onClick={choose}>Elegir {design.title.replace("Nupia ", "")} <ArrowUpRight aria-hidden="true" /></button>
      </div>
      <div className="experience-preview">
        <div className="preview-browser-bar"><span className="preview-browser-dots" aria-hidden="true">● ● ●</span><span>VISTA PREVIA / {design.title}</span></div>
        <button className="preview-snapshot" type="button" onClick={() => setPreviewOpen(true)} aria-label={`Ver ${design.title} a pantalla completa`}>
          <img key={design.id} src={`/images/previews/${design.id}.webp`} alt={`Vista previa de la web de ejemplo ${design.title}`} width={1440} height={1000} loading="lazy" />
          <span className="preview-snapshot__action"><Maximize2 aria-hidden="true" /> Ver a pantalla completa</span>
        </button>
        <p className="preview-caption">Una boda de ejemplo. Abridla para explorar cada detalle.</p>
      </div>
    </div>
    <FullscreenPreview open={previewOpen} onClose={() => setPreviewOpen(false)} title={design.title} url={design.previewUrl} />
  </section>;
}
