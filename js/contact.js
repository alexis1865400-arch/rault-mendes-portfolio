(() => {
  /* ===== Formulaire ===== */
  const formulaire = document.getElementById("formulaire");
  const statut = document.getElementById("formulaire-statut");

  if (formulaire && statut) {
    const envoyer = formulaire.querySelector('button[type="submit"]');

    formulaire.addEventListener("submit", async (e) => {
      e.preventDefault(); // la vérification native des champs a déjà eu lieu

      envoyer.disabled = true;
      statut.textContent = "Envoi en cours…";

      try {
        const reponse = await fetch(formulaire.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(formulaire)
        });
        const donnees = await reponse.json();
        if (!reponse.ok || !donnees.success) throw new Error(donnees.message);

        formulaire.reset();
        statut.textContent = "Merci ! Ton message a bien été envoyé, je te réponds rapidement.";
      } catch (erreur) {
        statut.textContent =
          "Oups, le message n'a pas pu partir. Réessaie ou écris-moi directement par e-mail.";
      } finally {
        envoyer.disabled = false;
      }
    });
  }

  /* ===== Pastille e-mail : un clic copie l'adresse ===== */
  const lienMail = document.querySelector("[data-copier]");

  if (lienMail) {
    const adresse = lienMail.dataset.copier;
    const texte = lienMail.querySelector(".contact-lien__texte");
    const libelle = texte.textContent;
    let minuteur;

    // Annonce pour les lecteurs d'écran
    const annonce = document.createElement("p");
    annonce.className = "visuellement-cache";
    annonce.setAttribute("role", "status");
    document.body.append(annonce);

    // Avec JavaScript, le lien devient un bouton « copier »
    lienMail.setAttribute("role", "button");
    lienMail.setAttribute("aria-label", `Copier l'adresse e-mail ${adresse}`);

    const copier = async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(adresse);
        texte.textContent = "Adresse copiée !";
        annonce.textContent = "Adresse e-mail copiée dans le presse-papiers";
        clearTimeout(minuteur);
        minuteur = setTimeout(() => {
          texte.textContent = libelle;
          annonce.textContent = "";
        }, 2500);
      } catch {
        // Copie impossible (navigateur ou page non sécurisée) : on ouvre la messagerie
        window.location.href = `mailto:${adresse}`;
      }
    };

    lienMail.addEventListener("click", copier);
    lienMail.addEventListener("keydown", (e) => {
      if (e.key === " ") copier(e); // un bouton se déclenche aussi avec la barre d'espace
    });
  }
})();