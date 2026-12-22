# The Friendship Practice (thefriendshippractice.com) : fiche de passation

État au 22 décembre 2026. `main` `b3c1f94`, contrôles GitHub verts. Les cinq contrôles relancés ce jour : aucun problème sur les 72 pages en ligne.

## Par où commencer

`README.md` (structure et parcours), `IMPLEMENTATION_MEMORY.md`, `SEO-PLAYBOOK.md`, `coding/CHANTIER_A_FAIRE.md`.

## Lancer

```bash
python3 -m http.server 8080
```

## Tester

```bash
npm run test:seo && npm run lint:editorial && npm run check:credentials && npm run check:faq && npm run check:links
```

Aucune installation nécessaire.

## Mettre en ligne

Fusion dans `main` : GitHub Pages (Jekyll) publie. `_config.yml` exclut du site les notes et les scripts.

## En attente au 22 décembre

- PR 31 : formulaire du défi dans les guides (à relire et fusionner par la propriétaire).
- PR 32 (brouillon) : mode sombre, clavier, boucle d'amélioration.
- PR 28 (brouillon) : plan d'activité.

## Décisions à préserver

- Coaching sans place ouverte pour le moment, Stripe non actif : les demandes arrivent par e-mail.
- Prix affiché en euros sur les pages françaises, en dollars sur les pages anglaises.

## Ce qui tourne sans IA

Tout le site, les formulaires et les séquences e-mail Kit, les statistiques GoatCounter, la génération SEO (`npm run publish:seo`).

## Pièges

- Les guides anglais (`guides/`) sont générés : modifier `seo-pages.json` puis `npm run publish:seo`, sinon le changement est écrasé.
- Les guides français (`fr/guides/`) sont écrits à la main.
- Toute page anglaise modifiée a souvent sa jumelle française.

## Travailler avec un agent moins fort (local ou Codex)

- Partir de `main` à jour (`git pull`). La propriétaire et d'autres sessions modifient aussi le dépôt.
- Une seule petite tâche à la fois, sur une branche à part, avec une pull request. La propriétaire fusionne.
- Lancer les vérifications avant et après. Si un test casse, annuler le changement plutôt que modifier le test.
- Demander avant tout ce qui dépense, met en ligne, envoie un message ou touche aux données des joueurs.
- Jamais de clé, de mot de passe ou de donnée personnelle dans Git.
