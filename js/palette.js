(() => {
  const PALETTES = { bleu: "bleue", avocado: "avocado", cookies: "cookies" };
  const DEFAUT = "bleu";
  const racine = document.documentElement;
  const pastilles = [...document.querySelectorAll(".nuancier__pastille")];
  const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Annonce pour les lecteurs d'écran
  const annonce = document.createElement("p");
  annonce.className = "visuellement-cache";
  annonce.setAttribute("role", "status");
  document.body.append(annonce);

  // Signature de graphiste : les codes des couleurs de la palette active
  const codes = document.querySelector(".palette-codes");
  const COULEURS = ["--bleu", "--beige", "--bleu-clair"];

  const lire = () => {
    try { return localStorage.getItem("palette"); } catch { return null; }
  };

  const memoriser = (palette) => {
    try {
      if (palette === DEFAUT) localStorage.removeItem("palette");
      else localStorage.setItem("palette", palette);
    } catch { /* stockage indisponible : le choix ne sera pas gardé */ }
  };

  function afficherCodes() {
    if (!codes) return;
    const style = getComputedStyle(racine);
    codes.replaceChildren(
      ...COULEURS.map((variable) => {
        const valeur = style.getPropertyValue(variable).trim().toUpperCase();
        const couleur = document.createElement("span");
        couleur.className = "palette-codes__couleur";
        couleur.style.setProperty("--c", valeur); // la pastille prend cette couleur
        couleur.textContent = valeur;
        return couleur;
      })
    );
  }

  // Les images avec data-variante changent de fichier selon la palette
  function appliquerImages(palette) {
    const taches = [...document.querySelectorAll("img[data-variante]")].map((img) => {
      img.dataset.srcDefaut ??= img.getAttribute("src");
      const cible = palette === DEFAUT
        ? img.dataset.srcDefaut
        : img.dataset.variante.replace("{palette}", palette);
      if (img.getAttribute("src") === cible) return Promise.resolve();

      const nouvelle = new Image();
      nouvelle.src = cible;
      return nouvelle.decode()
        .then(() => { img.src = cible; })
        .catch(() => { /* variante absente : on garde l'image actuelle */ });
    });
    return Promise.all(taches);
  }

  function choisir(palette, { sauver = true, animer = true } = {}) {
    if (!(palette in PALETTES)) palette = DEFAUT;

    if (animer && !reduireMouvement.matches) {
      racine.classList.add("palette-fondu");
      setTimeout(() => racine.classList.remove("palette-fondu"), 600);
    }

    if (palette === DEFAUT) delete racine.dataset.palette;
    else racine.dataset.palette = palette;

    pastilles.forEach((p) => p.setAttribute("aria-pressed", String(p.dataset.palette === palette)));
    afficherCodes();
    appliquerImages(palette).finally(() => racine.classList.remove("palette-demarrage"));
    if (sauver) memoriser(palette);
  }

  // Au chargement : on resynchronise les pastilles, les codes et les images
  choisir(lire(), { sauver: false, animer: false });
  setTimeout(() => racine.classList.remove("palette-demarrage"), 1500); // sécurité

  pastilles.forEach((pastille) => {
    pastille.addEventListener("click", () => {
      const palette = pastille.dataset.palette;
      choisir(palette);
      annonce.textContent = `Palette ${PALETTES[palette]} activée`;
    });
  });
})();
