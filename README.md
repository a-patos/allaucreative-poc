# AllauCreative — Version Statique Gratuite (0 €/mois)

POC complet du site **AllauCreative** (Moulage 3D & Corporel à Porcheville, 78) en version **100 % statique et autonome**, sans aucune dépendance à Wix :

- **13 pages pré-rendues en HTML statique (SSG)** pour un chargement instantané et un référencement Google optimal (`/`, `/moulage-3d`, `/galerie`, `/a-propos`, `/about-3`, `/about-3-1`, `/cartes-disponibles`, `/book-online`, `/gift-card`, `/blog`, `/cgv`, `/mentions-legales`, `/politique-de-confidentialite`).
- **91 photos hébergées localement** dans `public/media/` (aucun lien vers `static.wixstatic.com`).
- **Toutes les fonctionnalités interactives conservées** : filtres de catégories, galerie protégée avec filigrane sur `<canvas>`, modales de réservation Google Agenda, configurateur de carte cadeau, lecteur d'articles du blog, menu mobile.

## Développement local

```bash
npm install
npm run dev
```

## Build statique

```bash
# Pour un domaine personnalisé (ex. https://www.allaucreative.fr/)
npm run build

# Pour un sous-chemin GitHub Pages (ex. /allaucreative-poc/)
VITE_BASE=/allaucreative-poc/ npm run build
```

Le dossier généré `dist/` contient 100 % du site statique, déployable gratuitement sur :
- **Cloudflare Pages** (recommandé pour `www.allaucreative.fr` — HTTPS automatique, illimité, 0 €/mois)
- **GitHub Pages** (déjà configuré via `.github/workflows/deploy.yml`, 0 €/mois)
- **Netlify** ou **Vercel** (0 €/mois)

## Connecter `www.allaucreative.fr` (0 €/mois d'hébergement)

1. Connecter ce dépôt GitHub dans **Cloudflare Pages** (commande de build : `npm run build`, dossier de sortie : `dist`) ou activer le domaine personnalisé `www.allaucreative.fr` dans GitHub Pages (en repassant `VITE_BASE: /` et `SITE_ORIGIN: https://www.allaucreative.fr`).
2. Pointer les enregistrements DNS de `allaucreative.fr` vers Cloudflare Pages (ou GitHub Pages).
3. Désactiver le renouvellement automatique du forfait Wix `Light` (économie de **201,60 € / an**).
