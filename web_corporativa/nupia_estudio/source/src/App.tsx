import { useState } from "react";
import BrandNav from "./components/BrandNav";
import BrandHero from "./components/BrandHero";
import FeaturedExperience from "./components/FeaturedExperience";
import InvitationMoment from "./components/InvitationMoment";
import Collection from "./components/Collection";
import ContactMoment from "./components/ContactMoment";
import BrandClosing from "./components/BrandClosing";
import Questions from "./components/Questions";
import TemplateArchive from "./components/TemplateArchive";
import WebsiteExamples from "./components/WebsiteExamples";
import ScrollReveal from "./components/ScrollReveal";
import CookieConsent from "./components/CookieConsent";
import LegalPage from "./components/LegalPage";
import { legalPages } from "./data/legal";

const App = () => {
  const [selectedDesign, setSelectedDesign] = useState("");
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/plantillas") {
    return <CookieConsent><TemplateArchive /><BrandClosing /></CookieConsent>;
  }
  if (legalPages[path]) {
    return <CookieConsent><LegalPage path={path} /><BrandClosing /></CookieConsent>;
  }

  return (
  <CookieConsent>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <BrandNav />
    <ScrollReveal />
    <main id="contenido">
      <BrandHero />
      <FeaturedExperience />
      <Collection onChoose={setSelectedDesign} />
      <WebsiteExamples />
      <InvitationMoment />
      <Questions />
      <ContactMoment selectedDesign={selectedDesign} onDesignChange={setSelectedDesign} />
    </main>
    <BrandClosing />
  </CookieConsent>
  );
};

export default App;
