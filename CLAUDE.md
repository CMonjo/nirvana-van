# Nirvana Van

Site vitrine de Nirvana Van, fabricant artisanal de mini-caravanes : https://nirvana-van.com

Le site sert à obtenir des demandes (devis, location, contact). Il n'y a ni paiement en ligne, ni base de données, ni espace client.

⚠️ Ce repo est **public** : pas de secret ni de donnée client dans le code, les commits ou ce fichier.

## Mise en production

- **Un push sur `main` part directement en production** (Vercel, équipe `nirvana-van`, projet `nirvana-van`). Il n'y a ni CI ni tests automatiques.
- Avant de pousser : vérifier le résultat avec `yarn dev`, puis lancer `yarn build` (vérifie aussi les types et le lint).
- Un prix ou un texte peut aller directement sur `main`. Pour un changement plus gros, passer par une branche.
- `origin/develop` est une vieille branche de 2024, entièrement contenue dans `main`. Ne pas s'en servir.

## Commandes

Gestionnaire de paquets : **yarn v1** (`yarn.lock`).

```bash
yarn install --frozen-lockfile
yarn dev          # http://localhost:3000
yarn build
yarn lint
yarn format:fix   # prettier
```

`vercel link` et `vercel env pull` ajoutent parfois une ligne `.env*` à `.gitignore`. Elle est inutile (`.env*.local` est déjà ignoré) : ne pas la commiter.

## Technique

Next.js 14 (App Router), React 18, TypeScript, Tailwind + MUI, next-intl, framer-motion.

| Sujet                                   | Où                                                                                            |
| --------------------------------------- | --------------------------------------------------------------------------------------------- |
| Catalogue, options et **prix**          | `src/products/products.ts`                                                                    |
| Couleurs RAL                            | `src/products/ralColors.ts`                                                                   |
| Textes (fr, en, de)                     | `messages/*.json`                                                                             |
| Pages                                   | `src/app/[locale]/` : accueil, `teardrop`, `bike-camper`, `configurator`, `rental`, `contact` |
| Envoi des formulaires                   | `src/app/api/{quote,rental,contact}/route.ts`                                                 |
| Bandeau d'annonce                       | texte dans `src/utils/bannerMessage.ts`, lien et logo dans `src/app/[locale]/page.tsx`        |
| Scripts tiers (GTM, GA, widget AutoHub) | `src/app/[locale]/layout.tsx`                                                                 |
| Mentions légales, CGV, confidentialité  | `public/legals/` (docx + pdf)                                                                 |

## Catalogue et configurateur

- Deux produits : `teardrop` (un modèle) et `bike-camper` (« caravane vélo », modèles `classic` et `premium`).
- Le prix de base est écrit à deux endroits : `product.basePrice` et `model.basePrice`. Les changer ensemble.
- `classic` et `premium` ont chacun leur copie complète des options. Un changement de prix ou d'option se fait en général dans les deux.
- États d'une option : `included` (comprise), `onDemand` (sur demande), `soldOut` / `comingSoon` (barrée), `disabled` (non cliquable).
- Photo d'une option : `public/<produit>/configurator/<picture>`. La casse compte en production (`.JPG` ≠ `.jpg`).

## Traductions

Tout texte ajouté va dans les **trois** fichiers `fr`, `en`, `de`, avec les mêmes clés. Une clé absente s'affiche telle quelle à l'écran. Le français est la langue par défaut.

## E-mails (Brevo)

- Variable : `BREVO_API_KEY` (définie dans Vercel pour les trois environnements).
- Le devis utilise le template Brevo n° 2 et part deux fois : au client et à `contact@nirvana-van.com`. Location et contact partent seulement en interne.
- ⚠️ La même clé sert partout : avec elle, un formulaire testé en local ou en préversion envoie un **vrai e-mail**. Sans elle, l'envoi renvoie une erreur 500, c'est normal.

## Domaine

DNS et boîtes mail chez OVH, site hébergé par Vercel.
