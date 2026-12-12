const cibles = document.querySelectorAll(
  ".apropos, .services, .projets-accueil, .carrousel, .bande, .contact-carte, .liens-contact, .cv-apercu, .page-texte, .projet-nav"
);

if ("IntersectionObserver" in window) {
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("est-visible");
          observateur.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  cibles.forEach((c) => observateur.observe(c));
} else {
  cibles.forEach((c) => c.classList.add("est-visible"));
}