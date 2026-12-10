const boutons = [...document.querySelectorAll(".filtre")];
const sections = [...document.querySelectorAll(".carrousel")];
const cartes = [...document.querySelectorAll(".carte-projet")];
const resultat = document.getElementById("resultat-filtres");
const aucun = document.getElementById("aucun-projet");
const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)");
const etat = { categorie: "tous", type: "tous" };
const toggle = document.querySelector(".filtres__toggle");
const panneauFiltres = document.getElementById("filtres-panneau");
const badge = toggle.querySelector(".filtres__actifs");

/* ===== Carrousels : flèches ===== */
const FLECHE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

sections.forEach((section) => {
  const liste = section.querySelector(".carrousel__liste");
  const conteneur = section.querySelector(".carrousel__fleches");
  const titre = section.querySelector("h2").textContent;

  const fleches = [-1, 1].map((sens) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "fleche";
    bouton.dataset.sens = sens;
    bouton.setAttribute("aria-controls", liste.id);
    bouton.setAttribute("aria-label", `${titre} : projets ${sens < 0 ? "précédents" : "suivants"}`);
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
    const max = liste.scrollWidth - liste.clientWidth - 1;
    fleches.forEach((f) => {
      const inactive = Number(f.dataset.sens) < 0 ? liste.scrollLeft <= 1 : liste.scrollLeft >= max;
      f.setAttribute("aria-disabled", String(inactive));
    });
  };

  liste.addEventListener("scroll", majFleches, { passive: true });
  window.addEventListener("resize", majFleches);
  section._majFleches = majFleches;
  majFleches();
});

/* ===== Filtres ===== */
// La catégorie d'une carte = celle de son carrousel
cartes.forEach((c) => {
  c.dataset.categorie = c.closest(".carrousel").dataset.categorie;
});

const correspond = (carte, categorie, type) =>
  (categorie === "tous" || carte.dataset.categorie === categorie) &&
  (type === "tous" || carte.dataset.type === type);

// Un projet présent dans deux carrousels n'est compté qu'une fois
const compter = (categorie, type) =>
  new Set(
    cartes.filter((c) => correspond(c, categorie, type)).map((c) => c.dataset.projet)
  ).size;

function appliquer() {
  cartes.forEach((c) => {
    c.hidden = !correspond(c, etat.categorie, etat.type);
  });

  sections.forEach((s) => {
    s.hidden = !s.querySelector(".carte-projet:not([hidden])");
    if (!s.hidden) {
      s.querySelector(".carrousel__liste").scrollLeft = 0;
      s._majFleches();
    }
  });

  boutons.forEach((b) => {
    const { groupe, valeur } = b.dataset;
    b.setAttribute("aria-pressed", String(etat[groupe] === valeur));
    const nombre = b.querySelector(".filtre__nombre");
    if (nombre) {
      nombre.textContent =
        groupe === "categorie" ? compter(valeur, etat.type) : compter(etat.categorie, valeur);
    }
  });

  const total = compter(etat.categorie, etat.type);
  aucun.hidden = total > 0;
  resultat.textContent =
    total > 0
      ? `${total} projet${total > 1 ? "s" : ""} affiché${total > 1 ? "s" : ""}`
      : "Aucun projet ne correspond à ces filtres";

    const nbActifs = Object.values(etat).filter((v) => v !== "tous").length;
  badge.hidden = nbActifs === 0;
  badge.textContent = nbActifs;
  toggle.setAttribute(
    "aria-label",
    nbActifs ? `Filtres, ${nbActifs} actif${nbActifs > 1 ? "s" : ""}` : "Filtres"
  );
}

boutons.forEach((b) => {
  b.addEventListener("click", () => {
    etat[b.dataset.groupe] = b.dataset.valeur;
    appliquer();
  });
});

document.getElementById("reinitialiser").addEventListener("click", () => {
  etat.categorie = "tous";
  etat.type = "tous";
  appliquer();
});

/* ===== Filtres repliables (mobile) ===== */
toggle.addEventListener("click", () => {
  const ouvrir = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(ouvrir));
  panneauFiltres.classList.toggle("est-ouvert", ouvrir);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    toggle.setAttribute("aria-expanded", "false");
    panneauFiltres.classList.remove("est-ouvert");
    toggle.focus();
  }
});

/* ===== Filtre demandé dans l'adresse (?categorie=logos&type=pro) ===== */
const params = new URLSearchParams(window.location.search);
["categorie", "type"].forEach((groupe) => {
  const valeur = params.get(groupe);
  if (valeur && boutons.some((b) => b.dataset.groupe === groupe && b.dataset.valeur === valeur)) {
    etat[groupe] = valeur;
  }
});

appliquer();