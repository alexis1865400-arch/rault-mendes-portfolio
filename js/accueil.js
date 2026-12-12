/* ===== Onglets À propos / Compétences ===== */
const onglets = [...document.querySelectorAll('.onglets [role="tab"]')];
const corps = document.querySelector(".dossier__corps");
const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)");
let animHauteur = null;

function activer(onglet, { focus = false } = {}) {
  const hauteurAvant = corps.offsetHeight;
  animHauteur?.cancel();
  corps.style.overflow = "";

  onglets.forEach((o) => {
    const actif = o === onglet;
    o.setAttribute("aria-selected", String(actif));
    o.tabIndex = actif ? 0 : -1;

    const panneau = document.getElementById(o.getAttribute("aria-controls"));
    panneau.hidden = !actif;
    panneau.classList.remove("panneau--anime");
    if (actif && !reduireMouvement.matches) {
      void panneau.offsetWidth; // relance l'animation
      panneau.classList.add("panneau--anime");
    }
  });

  corps.dataset.actif = onglet.id.replace("onglet-", "");

  // Le dossier s'agrandit ou se réduit en douceur
  const hauteurApres = corps.offsetHeight;
  if (!reduireMouvement.matches && hauteurAvant !== hauteurApres) {
    corps.style.overflow = "hidden";
    const anim = corps.animate(
      [{ height: `${hauteurAvant}px` }, { height: `${hauteurApres}px` }],
      { duration: 350, easing: "ease" }
    );
    animHauteur = anim;
    const fin = () => { if (animHauteur === anim) corps.style.overflow = ""; };
    anim.addEventListener("finish", fin);
    anim.addEventListener("cancel", fin);
  }

  if (focus) onglet.focus();
}

onglets.forEach((onglet, i) => {
  onglet.addEventListener("click", () => {
    if (onglet.getAttribute("aria-selected") !== "true") activer(onglet);
  });

  // Flèches gauche/droite, Début et Fin au clavier
  onglet.addEventListener("keydown", (e) => {
    let cible = null;
    if (e.key === "ArrowRight") cible = onglets[(i + 1) % onglets.length];
    if (e.key === "ArrowLeft") cible = onglets[(i - 1 + onglets.length) % onglets.length];
    if (e.key === "Home") cible = onglets[0];
    if (e.key === "End") cible = onglets[onglets.length - 1];
    if (cible) {
      e.preventDefault();
      activer(cible, { focus: true });
    }
  });
});

/* ===== Personnage : la bulle change au clic ===== */
const personnage = document.querySelector(".personnage");
const bulle = document.querySelector(".bulle");

if (personnage && bulle) {
  const texteBulle = bulle.querySelector(".bulle__texte");
  const annonce = document.getElementById("annonce-bulle");

  const phrases = [
    "Dispo pour un stage !",
    "Dispo du 19/04 au 11/06 !",
    "Et en alternance aussi !",
    "Toujours dispo pour un stage !",
    "Psst… une surprise t'attend en bas de page !"
  ];

  // Sécurité : la phrase affichée au départ fait toujours partie de la liste
  const depart = texteBulle.textContent.trim();
  if (!phrases.includes(depart)) phrases.unshift(depart);
  let courante = phrases.indexOf(depart);

  const suivante = () => {
    if (phrases.length < 2) return;
    courante = (courante + 1) % phrases.length;
    texteBulle.textContent = phrases[courante];
    annonce.textContent = phrases[courante]; // lu par les lecteurs d'écran

    bulle.classList.remove("bulle--pop");
    void bulle.offsetWidth;
    bulle.classList.add("bulle--pop");
  };

  personnage.addEventListener("click", suivante);
  bulle.addEventListener("click", suivante);
}