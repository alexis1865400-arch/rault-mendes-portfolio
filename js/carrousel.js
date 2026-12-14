const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)");
const FLECHE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

document.querySelectorAll(".carrousel").forEach((section) => {
  const liste = section.querySelector(".carrousel__liste");
  const conteneur = section.querySelector(".carrousel__fleches");
  const titre = section.querySelector("h2").textContent;

  const fleches = [-1, 1].map((sens) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "fleche";
    bouton.dataset.sens = sens;
    bouton.setAttribute("aria-controls", liste.id);
    bouton.setAttribute("aria-label", `${titre} : ${sens < 0 ? "précédents" : "suivants"}`);
    bouton.innerHTML = FLECHE;
    bouton.addEventListener("click", () => {
      if (bouton.getAttribute("aria-disabled") === "true") return;
      liste.scrollBy({
        left: sens * liste.clientWidth * 0.8,
        behavior: reduireMouvement.matches ? "auto" : "smooth"
      });
    });
    conteneur.append(bouton);
    return bouton;
  });

  const majFleches = () => {
    // Si tout tient à l'écran (ordinateur), on cache les flèches
    conteneur.hidden = liste.scrollWidth <= liste.clientWidth + 1;
    const max = liste.scrollWidth - liste.clientWidth - 1;
    fleches.forEach((f) => {
      const inactive = Number(f.dataset.sens) < 0 ? liste.scrollLeft <= 1 : liste.scrollLeft >= max;
      f.setAttribute("aria-disabled", String(inactive));
    });
  };

  liste.addEventListener("scroll", majFleches, { passive: true });
  window.addEventListener("resize", majFleches);
  majFleches();
});