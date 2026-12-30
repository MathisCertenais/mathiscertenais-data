# mathiscertenais.fr — Mathis Certenais, Data & IA

Site vitrine business de Mathis Certenais : **Diagnostic Data** (10 jours, prix fixe,
garantie 3× ou remboursé) et **Implémentation** (systèmes data/IA pour PME et ETI).

- HTML/CSS statiques, **zéro JavaScript**, zéro cookie, zéro requête externe à l'affichage.
- Police Inter auto-hébergée (`assets/fonts/`), dark `#0b0e11`, accent `#fc4c02` — même
  socle visuel que `running.mathiscertenais.com`.
- Formulaire de contact en POST natif vers Web3Forms, redirection vers `/merci`.
- Déployé sur **Cloudflare Pages** (projet `mathiscertenais-data`), domaine
  `mathiscertenais.fr`. Le portfolio recherche reste sur `mathiscertenais.com`.

## Pages

| Fichier | URL |
|---|---|
| `index.html` | `/` — landing (hero, problème, offres, garantie, méthode, pour qui, à propos, FAQ, CTA) |
| `diagnostic.html` | `/diagnostic` — offre Diagnostic + extrait de livrable fictif |
| `implementation.html` | `/implementation` — avant/après, briques, maquette de tableau de bord |
| `mentions-legales.html` | `/mentions-legales` |
| `confidentialite.html` | `/confidentialite` |
| `merci.html` | `/merci` — page de succès du formulaire |
| `404.html` | page introuvable |

Cloudflare Pages sert automatiquement `/diagnostic` depuis `diagnostic.html` (URLs propres).

## À remplacer avant mise en ligne

- `WEB3FORMS_KEY_A_REMPLIR` dans `index.html` : créer la clé sur <https://web3forms.com>
  pour `contact@mathiscertenais.fr`, puis :

  ```bash
  sed -i '' 's/WEB3FORMS_KEY_A_REMPLIR/TA_CLE/' index.html
  ```

- Dans `mentions-legales.html` : remplacer « immatriculation en cours — SIRET à venir »
  par le SIRET quand la micro-entreprise est immatriculée.
- Section **Cas client** dans `index.html` : la section est en commentaire HTML. La
  décommenter après la livraison du premier client, avec accord écrit, métriques
  avant/après et vidéo — pas de note « 5/5 ».

## Aperçu local

```bash
python3 -m http.server 8787
# puis http://localhost:8787 — les URL propres (/diagnostic) sont servies par
# Cloudflare Pages ; en local, ouvrir /diagnostic.html, /implementation.html, etc.
```

## Déploiement

```bash
WRANGLER_HIDE_BANNER=true npx --yes wrangler pages deploy . \
  --project-name=mathiscertenais-data --branch=main --commit-dirty=true
```

Le worker `_worker.js` redirige `mathiscertenais-data.pages.dev`, les préversions,
`www.mathiscertenais.fr` et `data.mathiscertenais.com` vers
`https://mathiscertenais.fr` en 301.

## Structure

```
├── index.html, diagnostic.html, implementation.html, …
├── style.css            # design system complet (tokens coach-running + sections Hormozi)
├── _worker.js           # redirection 301 vers le domaine canonique
├── assets/mathis.webp   # portrait (selfie, recadré 4:5)
├── assets/og.png        # carte sociale 1200×630
├── assets/fonts/        # Inter variable + licence OFL
├── favicon.svg
├── robots.txt, sitemap.xml
```
