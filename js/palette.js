(() => {
  const PALETTES = { bleu: "bleue", avocado: "avocado", cookies: "cookies" };
  const DEFAUT = "bleu";
  const FAVICON_DEFAUT = "img/logo-site.svg";
  const COULEURS = ["--bleu", "--beige", "--bleu-clair"];
  const racine = document.documentElement;
  const pastilles = [...document.querySelectorAll(".nuancier__pastille")];
  const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)");
  let courante = DEFAUT;

  // Annonce pour les lecteurs d'écran
  const annonce = document.createElement("p");
  annonce.className = "visuellement-cache";
  annonce.setAttribute("role", "status");
  document.body.append(annonce);

  // Codes couleur : créés dans le nuancier de chaque page
  const nuancier = document.querySelector(".nuancier");
  let codes = document.querySelector(".palette-codes");
  if (!codes && nuancier) {
    codes = document.createElement("p");
    codes.className = "palette-codes";
    codes.setAttribute("aria-hidden", "true");
    nuancier.append(codes);
  }

  // Favicon : le logo de la palette active sert d'icône
  const favicon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');

  // Bouton de palette dans la barre de navigation (il n'a de sens qu'avec JavaScript)
  const listeNav = document.querySelector(".header__nav ul");
  let boutonNav = null;
  if (listeNav) {
    const li = document.createElement("li");
    boutonNav = document.createElement("button");
    boutonNav.type = "button";
    boutonNav.className = "palette-bouton";
    boutonNav.title = "Changer de palette";
    li.append(boutonNav);
    listeNav.append(li);

    boutonNav.addEventListener("click", () => {
      const noms = Object.keys(PALETTES);
      const suivante = noms[(noms.indexOf(courante) + 1) % noms.length];
      choisir(suivante);
      annonce.textContent = `Palette ${PALETTES[suivante]} activée`;
    });
  }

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

  function majFavicon(palette) {
    if (!favicon) return;
    favicon.href = palette === DEFAUT ? FAVICON_DEFAUT : `img/logo-site-${palette}.svg`;
  }

  function majBoutonNav() {
    if (boutonNav) {
      boutonNav.setAttribute("aria-label", `Changer de palette (actuelle : ${PALETTES[courante]})`);
    }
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
    courante = palette;

    if (animer && !reduireMouvement.matches) {
      racine.classList.add("palette-fondu");
      setTimeout(() => racine.classList.remove("palette-fondu"), 600);
    }

    if (palette === DEFAUT) delete racine.dataset.palette;
    else racine.dataset.palette = palette;

    pastilles.forEach((p) => p.setAttribute("aria-pressed", String(p.dataset.palette === palette)));
    afficherCodes();
    majFavicon(palette);
    majBoutonNav();
    appliquerImages(palette).finally(() => racine.classList.remove("palette-demarrage"));
    if (sauver) memoriser(palette);
  }

  // Au chargement : on resynchronise pastilles, codes, favicon, bouton et images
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