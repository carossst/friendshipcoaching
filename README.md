# The Friendship Practice

Static website for **The Friendship Practice**, a practical friendship coaching offer by Carole Stromboni.

Live site : [thefriendshippractice.com](https://thefriendshippractice.com)

## Structure

| Fichier | Rôle |
|---|---|
| `index.html`, `fr/index.html` | Page d'accueil (EN, FR) : défi gratuit, coaching, FAQ |
| `challenge.html`, `fr/defi.html` | Défi amitié de 7 jours (verrouillé jusqu'à l'inscription) |
| `challenge-confirmed.html`, `fr/defi-confirme.html` | Page après la confirmation de l'email (Kit) |
| `quiz.html`, `fr/quiz.html` | Quiz de 5 questions |
| `tracker.html`, `fr/tracker.html` | Suivi des heures passées ensemble (données dans le navigateur) |
| `terms.html`, `privacy.html`, `disclaimer.html`, `refund-cancellation.html` | Pages légales (EN) |
| `fr/conditions.html`, `fr/confidentialite.html`, `fr/avertissement.html`, `fr/remboursement-annulation.html` | Pages légales (FR) |
| `thank-you.html`, `intake.html` | Après paiement (pas encore utilisées) |
| `funnel-tracking.js` | Événements GoatCounter du parcours (clics défi, coaching, inscription) |
| `Fcoaching.css` | Feuille de style unique (design tokens, mode sombre) |
| `seo-pages.json` | Source de vérité SEO : pages et contenu des guides anglais |
| `guides/` | Guides anglais, **générés** depuis `seo-pages.json` |
| `fr/guides/` | Guides français, écrits à la main (`scripts/build-fr-guide.py` pour en créer) |
| `_config.yml` | Exclut du site publié les notes, scripts et fichiers de travail |
| `scripts/` | Génération guides / sitemap / robots / llms / RSS + vérifications |

## Parcours actuel

1. Le visiteur s'inscrit au défi avec son email (formulaire Kit 9503059 en anglais, 9656904 en français).
2. Kit le renvoie directement sur `challenge.html?unlocked=1` (ou `fr/defi.html?unlocked=1`) : le défi s'ouvre tout de suite.
3. Kit envoie un mail de confirmation, puis un mail par jour pendant 7 jours. Les liens `#day-N` de ces mails débloquent aussi la page (et sont convertis en `#jour-N` côté français).
4. Coaching : pas de place ouverte pour l'instant. Les visiteurs demandent une place par email (`contact@thefriendshippractice.com`). Stripe n'est pas encore actif.

## Modifier un guide anglais

Les guides anglais sont regénérés à chaque `npm run publish:seo`. Toute modification faite directement dans `guides/*/index.html` est écrasée : modifier `seo-pages.json`, puis lancer `npm run publish:seo`.

Les vérifications tournent aussi sur GitHub à chaque pull request (`.github/workflows/site-checks.yml`).

## Images et icônes

Le site pointe vers un dossier `icons/` pour les favicons :

- `icons/favicon.svg`
- `icons/favicon.ico`
- `icons/favicon-32.png`
- `icons/favicon-16.png`
- `icons/apple-touch-icon.png`

L'image Open Graph utilisée par les balises sociales est :

- `icons/og-image.jpg`

## Déploiement (GitHub Pages)

1. Push le repo sur GitHub.
2. Settings → Pages → Source : `main` branch, `/ (root)`.
3. Custom domain : `thefriendshippractice.com` (le fichier `CNAME` est déjà là).
4. Activer **Enforce HTTPS**.
5. Côté DNS du domaine, créer un `CNAME` vers `<username>.github.io`.

## Stack

- HTML5 et CSS, avec un peu de JavaScript pour le défi, le quiz, le suivi et la mesure d'audience
- CSS unique avec design tokens (variables CSS)
- Polices système (zéro requête externe)
- FAQ accessible via `<details>` natif

## SEO

- Générer les fichiers SEO :
  - `npm run publish:seo`
- Vérifier les balises des pages :
  - `npm run test:seo`
- Générer ou régénérer les guides SEO :
  - `npm run generate:guides`

## Licence

Code et contenu © 2026 Carole Stromboni. Tous droits réservés.
