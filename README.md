# Samuel Mukadi — portfolio

Le site de présentation de **Samuel Mukadi**, concepteur logiciel & IA agentique : je développe des sites web et des solutions grâce à l'IA.

Il sera publié à l'adresse **https://samuel-mukadi.github.io** (GitHub Pages, avec le https).

## Ce qu'il contient

Une seule page, pensée d'abord pour le téléphone :

- **Haut de page** : qui je suis, en une phrase, trois chiffres vrais, mes boutons de contact
  et le **paquet de cartes de mes projets** (Surprises Numériques, Sangona, DOP Idara, DeVrs). La carte du dessus part
  sur le côté avec les flèches, en la faisant glisser du doigt, ou toute seule toutes les 6 secondes.
  Le bouton fléché d'une carte ouvre sa fiche complète ; pour un projet en ligne (champ `lien`),
  il ouvre directement le site (Surprises Numériques → https://surprisesnumeriques.com).
- **Ruban rouge** : mes compétences et ma méthode, qui glissent quand on fait défiler la page.
- **Qui suis-je ?** : mon histoire, ma photo dans le grand carré, ce que je fais
  (sites web, solutions, grâce à l'IA) et ma méthode en 4 étapes.
- **Compétences** : gestion de projet et conception, développer grâce à l'IA, Git et GitHub,
  mise en ligne de sites, développement web (HTML, CSS), bureautique et Canva, et, en apprentissage, JavaScript, Node.js, React, TypeScript,
  Astro, l'écosystème JavaScript et Python.
- **Avis** (« Ce qu'ils pensent de moi ») : seulement des avis vrais. Avec Firebase réglé,
  la personne remplit un petit formulaire ; son avis arrive **en attente** et ne s'affiche qu'après
  validation par Samuel dans la console Firebase (champ `valide` → `true`). Protégé par
  `firebase/firestore.rules`. À chaque nouvel avis, Samuel reçoit un e-mail (messager Web3Forms)
  avec l'avis et un **lien direct** vers lui dans la console : changer `valide` de faux à vrai pour
  le publier ; pour le refuser, menu ⋮ du document > « Supprimer le document » (et non « Supprimer
  les champs »). Envoi **idempotent** : un avis renvoyé plusieurs fois (mauvaise connexion) garde le
  même identifiant, il n'arrive qu'une fois et ne donne qu'un e-mail. Sans Firebase, le bouton ouvre WhatsApp.
- **Contact** : on choisit son besoin, pour quand, puis **comment écrire : par e-mail ou sur WhatsApp**.
  - Par e-mail : nom, e-mail et message partent par le messager Web3Forms. Samuel reçoit un e-mail
    et répond depuis Gmail avec « Répondre » (la réponse va directement à la personne).
    Pas de double envoi : le bouton est bloqué pendant l'envoi, et le même message renvoyé ne repart
    pas. S'il repart quand même après une coupure, il garde la même référence dans l'objet : Gmail
    range les deux ensemble.
  - Sur WhatsApp : WhatsApp s'ouvre avec le message déjà écrit. Rien ne part sans la personne.
  - L'adresse e-mail et GitHub restent affichés en dessous.
- **Bas de page** : mes contacts, mon nom en grand, le menu.
- Un **rond WhatsApp** reste en bas à droite de l'écran pendant la lecture.

Inspiration : la façon dont le site aquidev.com présente ses projets (cartes empilées, mots penchés,
bloc de contact à choisir). Aucun texte, image ou code n'en est copié.

## Comment c'est fait

- [Astro](https://astro.build) produit des pages HTML simples et légères.
- Polices du système : rien à télécharger, le site s'ouvre vite même avec une connexion lente.
- Couleurs « Nuit et rouge » : nuit `#12141C`, rouge `#C62828` (le rouge de Sangona),
  or `#F5B841`, bordeaux `#4A0F14`, crème `#FFF7F0`.
- Sécurité : la page n'accepte que ses propres fichiers (règle « Content-Security-Policy »),
  aucun script venu d'ailleurs. Les formulaires (avis, contact) ne partent que vers Firebase et
  Web3Forms. Le numéro WhatsApp n'est pas affiché en texte (il reste dans le lien WhatsApp).
- Pour les personnes qui préfèrent moins de mouvement (réglage du téléphone), les animations
  s'arrêtent et les cartes ne défilent pas toutes seules.

## Lancer le site sur son ordinateur

Il faut Node.js 22.23 ou plus récent.

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée (en général http://localhost:4321).

## Où modifier quoi

| Pour changer…                          | Ouvrir                              |
| -------------------------------------- | ----------------------------------- |
| les textes d'une section               | `src/components/<Section>.astro`    |
| les 3 projets (et la démo)             | `src/data/projets.js`               |
| les avis reçus autrement (WhatsApp…)   | `src/data/avis.js`                  |
| les avis en direct (projet Firebase)   | `src/data/firebase.js` ; règles : `firebase/firestore.rules` |
| le messager e-mail (avis et Contact)   | `src/data/web3forms.js` (la clé reçue de web3forms.com) |
| WhatsApp, e-mail, GitHub               | `src/data/contact.js`               |
| les couleurs et les boutons            | `src/styles/global.css`             |
| les images des projets                 | `public/images/`                    |
| ma photo (dans « Qui suis-je ? »)      | `node outils/preparer-photo.mjs <photo> public/images/samuel 800 800` (la réduit et la rend légère) |
| le titre et la description             | `src/pages/index.astro`             |
| ma photo dans les petits ronds (haut et bas) | `public/images/samuel-rond.*` (240 × 240, faite avec `outils/preparer-photo.mjs`) |
| l'image d'aperçu (partage WhatsApp…)   | `outils/image-apercu.html` (photo : `outils/photo-apercu.jpg`), puis `node outils/fabriquer-image-apercu.mjs` et augmenter le `?v=` dans `src/layouts/Base.astro` |
