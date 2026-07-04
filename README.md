# Rangeo — site d'affiliation déco/organisation

Site Next.js pour promouvoir des produits Amazon Associates sans exposer
directement les liens affiliés (redirection via `/go/[slug]`).

## Avant de déployer

1. Ouvre `lib/produits.ts` et remplace `TON-TAG-20` par ton vrai identifiant
   Amazon Associates (obtenu après inscription sur
   https://affiliate-program.amazon.fr), et remplace les URLs `EXEMPLE1`...
   par tes vrais liens produits Amazon.
2. Complète tes coordonnées dans `app/mentions-legales/page.tsx`
   (nom/raison sociale, email de contact).
3. (Optionnel) Remplace les images Unsplash par les vraies photos produit,
   ou garde-les pour illustrer les articles (elles sont libres de droit).

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000

## Déployer gratuitement sur Vercel

1. Crée un dépôt GitHub et pousse ce projet :
   ```bash
   git init
   git add .
   git commit -m "Site Rangeo"
   git branch -M main
   git remote add origin https://github.com/TON-USER/rangeo.git
   git push -u origin main
   ```
2. Va sur https://vercel.com (le même compte que ton portfolio),
   clique "Add New Project", importe le dépôt `rangeo`.
3. Vercel détecte Next.js automatiquement — laisse les réglages par défaut
   et clique "Deploy". C'est gratuit, aucune carte bancaire requise pour ce
   tier.
4. Ton site sera en ligne sur `rangeo-xxx.vercel.app`. Tu peux ensuite
   ajouter un nom de domaine perso (payant, ~10€/an) plus tard si tu veux,
   mais ce n'est pas obligatoire pour commencer ni pour candidater chez
   Amazon Associates.

## Ajouter un nouvel article ou produit

- Nouveaux produits → ajoute une entrée dans `lib/produits.ts`
- Nouvel article → ajoute une entrée dans `lib/articles.ts`

Aucune autre modification de code n'est nécessaire : les pages se génèrent
automatiquement à partir de ces fichiers.
