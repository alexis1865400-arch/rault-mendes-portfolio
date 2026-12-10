---
name: nouvelle-page-projet
description: Crée une page projet du portfolio d'Alexis à partir du modèle HTML : titre, textes, images, projets précédent/suivant. À utiliser pour ajouter ou dupliquer un projet.
---

# Nouvelle page projet

Génère la page HTML d'un projet du portfolio d'Alexis Rault--Mendes (graphic designer) en suivant son modèle `assets/modele-projet.html`.

## 1. Rassembler les informations
Demande en UN seul message ce qui manque (ne repose pas ce qui est déjà donné) :
- nom du projet et **slug** (minuscules, tirets, sans accents) → fichier `projet-<slug>.html`
- type : `pro`, `perso` ou `etude` ; catégorie(s) : `affiches`, `logos`, `communication`, `sites`
- année, outils, domaine (pour les étiquettes)
- contexte, 3 objectifs, 4 étapes de démarche, bilan (3 points), couleurs (hex) et 2 typographies
- images disponibles : couverture, visuels finaux, mockups (il peut ne pas y en avoir)
- pour un site web : l'adresse à afficher dans le cadre navigable
- slugs du projet précédent et du projet suivant

Si une information manque, **ne l'invente pas** : mets un court texte entre crochets avec un commentaire `<!-- À COMPLÉTER -->`.

## 2. Construire la page
1. Pars de `assets/modele-projet.html`. Garde le `<head>` (feuilles de style, scripts), le header, le bandeau et le footer tels quels.
2. Remplace : `<title>` (`<Titre> | Rault--Mendes, graphic designer`), meta description (150 caractères maximum, mots-clés naturels), h1, type de projet, étiquettes, textes, images.
3. Images : nommer `projet-<slug>-couverture.jpg`, `-visuel-01.jpg`, `-mockup-01.jpg`. Chaque `alt` décrit réellement le visuel. Renseigner `width` et `height` réels si connus.
4. Supprime les sections sans contenu (mockups, site navigable). Garde un seul `<h1>`.
5. Renseigne les liens précédent / suivant avec `projet-<slug>.html`.
6. N'ajoute ni classe CSS, ni style en ligne, ni script (sauf `--couleur` des pastilles de couleur).

## 3. Rendre le résultat
- Donne le code **dans le chat** (Alexis gère ses fichiers lui-même).
- Ajoute ensuite le bloc `<li class="carte-projet" data-projet="..." data-type="...">` à coller dans `projets.html`, dans le bon carrousel. Si le projet est dans deux catégories : un bloc par carrousel, avec le même `data-projet`.
- Termine par la liste des fichiers images attendus, avec leurs noms exacts.

## 4. Style des textes
Français correct, première personne (« j'ai conçu… »), phrases courtes et concrètes, pas de superlatifs creux. Corrige l'orthographe sans changer le sens. N'invente rien sur le client ni sur les résultats.