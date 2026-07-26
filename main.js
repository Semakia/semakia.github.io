// Révèle les blocs à l'entrée dans le viewport.
// La classe "js" n'est posée que si ce script tourne : sans lui, le contenu
// reste visible par défaut (aucun risque de page blanche).
document.documentElement.classList.add("js");

const revealables = document.querySelectorAll(
  ".project, .skill-card, .approach-card, .page-section"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealables.forEach((element) => observer.observe(element));
