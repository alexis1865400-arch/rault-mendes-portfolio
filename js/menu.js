const bouton = document.querySelector(".header__burger");
const menu = document.getElementById("menu-principal");

if (bouton && menu) {
  const basculer = (ouvrir) => {
    bouton.setAttribute("aria-expanded", String(ouvrir));
    menu.classList.toggle("est-ouvert", ouvrir);
  };

  bouton.addEventListener("click", () => {
    basculer(bouton.getAttribute("aria-expanded") !== "true");
  });

  // Échap ferme le menu et remet le focus sur le bouton
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
      basculer(false);
      bouton.focus();
    }
  });
}