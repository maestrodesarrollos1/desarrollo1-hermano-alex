import { useState, type ReactNode } from "react";
import { Cookie } from "lucide-react";
import { CookieContext, CONSENT_KEY, CONSENT_MAX_AGE, type CookieChoice } from "../data/cookiePreferences";

const readChoice = (): CookieChoice => {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
    if (saved && ["accepted", "rejected"].includes(saved.choice) && Number.isFinite(saved.date) && saved.date <= Date.now() && Date.now() - saved.date < CONSENT_MAX_AGE) return saved.choice;
  } catch { /* Storage may be unavailable or contain an obsolete value. */ }
  return null;
};
export default function CookieConsent({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<CookieChoice>(readChoice);
  const [visible, setVisible] = useState(() => readChoice() === null);
  const choose = (next: Exclude<CookieChoice, null>) => {
    setChoice(next);
    setVisible(false);
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: next, date: Date.now() })); } catch { /* Keep the choice in memory for this visit. */ }
  };
  return <CookieContext.Provider value={{ choice, choose, openPreferences: () => setVisible(true) }}>
    {children}
    {visible && <section className="cookie-notice" role="region" aria-labelledby="cookie-title">
      <div className="cookie-notice__copy"><Cookie aria-hidden="true" /><div><h2 id="cookie-title">Aviso de cookies</h2><p>Guardamos vuestra elección en este navegador. No usamos cookies de análisis ni publicidad. Las invitaciones externas pueden usar sus propias cookies y solo se cargan si aceptáis.</p><a href="/politica-de-cookies">Leer la política de cookies</a></div></div>
      <div className="cookie-notice__actions"><button type="button" onClick={() => choose("rejected")}>Rechazar</button><button type="button" onClick={() => choose("accepted")}>Aceptar</button></div>
    </section>}
  </CookieContext.Provider>;
}
