import { useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import FullscreenPreview from "./FullscreenPreview";

const examples = [
  { id: "lucia-cesar", title: "Lucía y César", url: "https://invitacion-lucia-y-cesar.cmsj.es/es" },
  { id: "adrian-gema", title: "Adrián y Gema", url: "https://invitacion-adrian-y-gema.cmsj.es/es" },
];
export default function WebsiteExamples() {
  const [selected, setSelected] = useState<(typeof examples)[number] | null>(null);
  return <section id="ejemplos" className="website-examples brand-shell" aria-labelledby="examples-title">
    <div className="examples-intro"><div><p className="brand-index">PAREJAS QUE HAN CONFIADO EN NUPIA</p><h2 id="examples-title">Nuestros clientes<br /><em>satisfechos.</em></h2></div><p>Lucía y César. Adrián y Gema. Conoced sus invitaciones y descubrid cómo llevamos su historia a la web.</p></div>
    <div className="examples-grid">{examples.map(example => <article className="example-card" key={example.id}>
      <button className="preview-snapshot" type="button" onClick={() => setSelected(example)} aria-label={`Ver la invitación de ${example.title}`}><img src={`/images/previews/${example.id}.webp`} width={1440} height={1000} alt={`Vista previa de la invitación de ${example.title}`} loading="lazy" /><span className="preview-snapshot__action"><Maximize2 aria-hidden="true" /> Ver invitación</span></button>
      <div className="example-card__caption"><h3>{example.title}</h3><a href={example.url} target="_blank" rel="noreferrer" className="text-link">Visitar web <ArrowUpRight aria-hidden="true" /></a></div>
    </article>)}</div>
    {selected && <FullscreenPreview open onClose={() => setSelected(null)} title={selected.title} url={selected.url} />}
  </section>;
}
