# Portfolio de Rinasoa Ramarosandratana

Site personnel, publié sur <https://ramarosandratan.github.io/portfolio/>.
Site statique Astro, en français (par défaut) et en anglais (`/en/`).

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321/portfolio/
npm run check    # types, build et contrôle du contenu
```

## Où modifier quoi

| Pour changer | Fichier |
|---|---|
| Les textes français | `src/i18n/fr.ts` |
| Les textes anglais (même forme que le français) | `src/i18n/en.ts` |
| Les projets (technologies, lien, dessin) | `src/data/projects.ts` |
| E-mail, liens, nom du fichier CV | `src/data/site.ts` |
| Couleurs, polices, boutons, cartes | `src/styles/global.css` |
| En-tête, menu, pied de page, fond animé | `src/layouts/Base.astro` |
| Le CV | `public/CV_RAMAROSANDRATANA_FullStack.pdf` |
| L'image de partage | `npm run og` (écrit `public/og-image.png`) |

Ajouter un projet : une entrée dans `src/data/projects.ts`, puis ses textes
sous le même identifiant dans `fr.ts` et `en.ts`. La fiche et les cartes se créent seules.

## Règles de contenu

- Rien d'inventé : ni projet, ni chiffre, ni client, ni avis.
- Aucun code, capture ou nom de projet interne d'un employeur.
- Pas d'adresse postale : la ville suffit.
- Aucune ressource tierce chargée par les pages (polices hébergées avec le site).

`npm run check` fait échouer la publication si un lien interne casse, si une page
perd son titre ou sa description, ou si un mot écarté revient.

## Formulaire de contact

Le formulaire envoie par EmailJS. Les trois identifiants se règlent dans les
variables du dépôt GitHub (voir `.env.example`). Sans eux, le formulaire affiche
l'adresse e-mail à la place.

## Publication

Chaque fusion dans `main` construit et publie le site
(`.github/workflows/deploy.yml`). Dans GitHub : Settings > Pages > Source = « GitHub Actions ».
