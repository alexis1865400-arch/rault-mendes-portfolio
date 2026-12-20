const zoomables = [...document.querySelectorAll(
  ".grille-visuels img, .mosaique img, .projet-hero__visuel, .charte--plan img, .defilement img"
)];

if (zoomables.length) {
  const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  const CROIX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  const dialogue = document.createElement("dialog");
  dialogue.className = "lightbox";
  dialogue.setAttribute("aria-label", "Image agrandie");
  dialogue.innerHTML = `
    <button class="lightbox__btn lightbox__fermer" type="button" aria-label="Fermer">${CROIX}</button>
    <button class="lightbox__btn lightbox__prec" type="button" aria-label="Image précédente">${CHEVRON}</button>
    <figure class="lightbox__figure">
      <img class="lightbox__image" alt="">
      <figcaption class="lightbox__legende" aria-hidden="true"></figcaption>
    </figure>
    <button class="lightbox__btn lightbox__suiv" type="button" aria-label="Image suivante">${CHEVRON}</button>`;
  document.body.append(dialogue);

  const image = dialogue.querySelector(".lightbox__image");
  const legende = dialogue.querySelector(".lightbox__legende");
  const precedent = dialogue.querySelector(".lightbox__prec");
  const suivant = dialogue.querySelector(".lightbox__suiv");

  let groupe = [];
  let index = 0;
  let declencheur = null;

  function afficher(i) {
    index = (i + groupe.length) % groupe.length;
    const source = groupe[index];
    image.src = source.dataset.grand || source.currentSrc || source.src;
    image.alt = source.alt;
    legende.textContent =
      groupe.length > 1 ? `${source.alt} (${index + 1}/${groupe.length})` : source.alt;
  }

  // Chaque image devient un bouton « agrandir » (utilisable au clavier)
  zoomables.forEach((img) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "zoom";
    bouton.setAttribute("aria-label", `Agrandir : ${img.alt}`);
    img.replaceWith(bouton);
    bouton.append(img);

    bouton.addEventListener("click", () => {
      const section = bouton.closest("section");
      groupe = zoomables.filter((z) => z.closest("section") === section);
      declencheur = bouton;
      precedent.hidden = suivant.hidden = groupe.length < 2;
      afficher(groupe.indexOf(img));
      dialogue.showModal();
    });
  });

  precedent.addEventListener("click", () => afficher(index - 1));
  suivant.addEventListener("click", () => afficher(index + 1));
  dialogue.querySelector(".lightbox__fermer").addEventListener("click", () => dialogue.close());

  // Un clic en dehors de l'image et des boutons ferme le zoom
  dialogue.addEventListener("click", (e) => {
    if (!e.target.closest("img, button")) dialogue.close();
  });

  // Flèches du clavier (Échap est géré par le navigateur)
  dialogue.addEventListener("keydown", (e) => {
    if (groupe.length < 2) return;
    if (e.key === "ArrowLeft") afficher(index - 1);
    if (e.key === "ArrowRight") afficher(index + 1);
  });

  // Balayage au doigt
  let departX = null;
  dialogue.addEventListener("touchstart", (e) => { departX = e.touches[0].clientX; }, { passive: true });
  dialogue.addEventListener("touchend", (e) => {
    if (departX === null || groupe.length < 2) return;
    const ecart = e.changedTouches[0].clientX - departX;
    if (Math.abs(ecart) > 50) afficher(index + (ecart < 0 ? 1 : -1));
    departX = null;
  });

  // Le focus revient sur l'image cliquée
  dialogue.addEventListener("close", () => declencheur?.focus());
}
