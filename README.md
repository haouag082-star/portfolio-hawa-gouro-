# Portfolio — Hawa Gouro

Site vitrine institutionnel bilingue (FR/EN) sans étape de compilation, piloté par `/data` et déployable sur Netlify, Vercel ou GitHub Pages.

## 1. Modifier les textes
Ouvrir `data/content.js` :
- Textes d'interface, présentation, compétences, expériences et contact : `i18n.fr` et `i18n.en`.
- Coordonnées publiques (`email`, `linkedin`, `location`) et configuration (`formEndpoint`, `cvFile`) dans `meta`.

## 2. Ajouter une photo dans la galerie (5 étapes)
1. Déposer le fichier recadré (format WebP recommandé) dans `Assets/gallery/`.
2. Copier un bloc modèle dans `data/gallery.js` (tableau `items`).
3. Renseigner `src`, `category`, `date` et la légende FR/EN selon le modèle « Activité, lieu, mois année » (sans nom de personne).
4. Si d'autres personnes sont reconnaissables, vérifier leur accord et passer `people_identifiable: true` et `consent: true` (flouter tout QR code ou élément sensible avant dépôt).
5. Passer `visible: true` : la section *Réalisations* et son lien de navigation s'activent automatiquement dès qu'une photo est publiée.

## 3. Anonymiser un document avant publication
- Ne jamais déposer le diplôme original ni un document contenant une date de naissance, un numéro officiel ou des noms de tiers non publics.
- Masquer/biffer les noms et données personnelles sur l'image ou le PDF, placer le fichier dans `Assets/gallery/` (avec `type: "document"` et `public: true`) ou `Assets/docs/`, et activer `visible: true`.

## 4. Ajouter un projet ou une certification
- **Projet D-CLIC** : compléter les champs (`period`, `context`, `role`, `description`, `tools`, `deliverable`, `link`, `video`, `image`) de l'entrée correspondante dans `data/projects.js`. Le champ `grade` n'est affiché que lorsqu'il est renseigné.
- **Certification** : copier l'image dans `Assets/certifs/` (nom simple sans accent ni espace) puis ajouter une entrée `{ visible: true, title, issuer, program, session, date, image, file, public }` dans `data/content.js`. Le bouton *Télécharger* n'apparaît que si `file` est renseigné et `public: true`.

## 5. Convertir les images en WebP
Utiliser `scripts/convert-webp.ps1` (nécessite `cwebp` installé) ou Squoosh (`https://squoosh.app`, hauteur max 1200 px pour le portrait), puis mettre à jour le chemin (`.webp`) dans `data/content.js` ou `data/gallery.js`.

## 6. Brancher le formulaire et publier le CV
- **Formulaire** : renseigner `meta.formEndpoint` dans `data/content.js` avec votre URL Formspree ou Netlify Forms. Si ce champ reste vide, le formulaire ouvre la messagerie via `mailto:`.
- **CV** : déposer le PDF dans `Assets/docs/cv.pdf` et renseigner `meta.cvFile: "Assets/docs/cv.pdf"`. **Important : le CV publié ne doit contenir aucun numéro de téléphone.**

## 7. Déploiement
Déposer le dossier complet sur Netlify, Vercel ou GitHub Pages (aucune commande de build requise, racine du site = dossier contenant `index.html`).

## 8. Champs encore vides à renseigner
- `data/content.js` → `meta.siteUrl`, `meta.formEndpoint`, `meta.cvFile`
- `data/content.js` → `certifications.groups[0..1].items[].file` (si publication ultérieure des attestations DisasterReady)
- `data/gallery.js` → `visible`, `consent`, `public`, recadrage/floutage des photos existantes, ajout des photos manquantes (`stand-refamp-fev-2026`, `soutenance-2`), légendes de soutenance et emplacements vides
- `data/projects.js` → `period`, `context`, `role`, `description`, `tools`, `deliverable`, `link`, `video`, `image`, `grade` des 4 projets D-CLIC
