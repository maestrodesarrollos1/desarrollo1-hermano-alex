import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section-arrived");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".featured-work__intro, .collection__intro, .experience-picker, .experience-detail, .examples-intro, .example-card, .process-copy, .questions, .contact-moment").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
