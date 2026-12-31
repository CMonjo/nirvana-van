# Nirvana Van

Site vitrine de Nirvana Van, fabricant artisanal de mini-caravanes : https://nirvana-van.com

Le site sert à obtenir des demandes (devis, location, contact). Il n'y a ni paiement en ligne, ni base de données, ni espace client.

⚠️ Ce repo est **public** : pas de secret ni de donnée client dans le code, les commits ou ce fichier.

## Flow obligatoire : préversion, validation, publication

**Ne jamais commiter ni pousser directement sur `main`.** Tout ce qui arrive sur `main` est en ligne 2 minutes plus tard, sans relecture ni tests automatiques. Ce flow s'applique à toute modification du site, même un mot ou un prix.

1. **Comprendre.** Reformuler la demande en une phrase. S'il manque une info (prix, dimension, modèle concerné), la demander. Ne jamais l'inventer.
2. **Créer une branche** depuis la dernière version de `main` : `git fetch origin && git switch -c modif/nom-court origin/main`.
3. **Modifier** le strict nécessaire, puis lancer `yarn build`.
4. **Pousser la branche et ouvrir une pull request** vers `main`. Relire le diff : seules les lignes prévues doivent avoir changé.
5. **Attendre la préversion** (environ 2 minutes). Vercel la crée tout seul pour chaque branche. Vérifier qu'elle est « Ready » avec le connecteur Vercel ou dans le commentaire de Vercel sur la pull request.
6. **Envoyer le lien de préversion**, directement sur la page modifiée, avec la liste de ce qu'il faut vérifier. Puis **s'arrêter et attendre la réponse**.
7. Selon la réponse :
   - **correction demandée** : la faire sur la même branche, puis renvoyer le lien ;
   - **« je publie »** : fusionner la pull request, vérifier que le déploiement de production est « Ready », puis donner le lien de la page en ligne ;
   - **abandon** : fermer la pull request sans la fusionner.

Règles :

- La demande de départ ne vaut pas validation. Ne fusionner qu'après un « je publie » (ou équivalent clair) donné **après** l'envoi de la préversion, et pour cette modification seulement.
- Une modification par branche. Ne pas réutiliser une branche déjà fusionnée.
- Si un déploiement échoue, le site en ligne ne bouge pas : expliquer l'erreur simplement et corriger sur la branche.
- Pour revenir en arrière : `git revert` du commit sur une nouvelle branche, puis le même flow.
- Les préversions demandent d'être connecté à Vercel avec un compte membre de l'équipe `nirvana-van`.
- Les formulaires d'une préversion envoient de **vrais e-mails** : le rappeler avant d'en faire tester un.
- Parler en français, simplement, sans jargon.

## Hébergement

Vercel, équipe `nirvana-van`, projet `nirvana-van`, branche de production `main`. `origin/develop` est une vieille branche de 2024, entièrement contenue dans `main` : ne pas s'en servir.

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

| Sujet                                                 | Où                                                                                                                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Catalogue, options et **prix**                        | `src/products/products.ts`                                                                                                                                                           |
| Couleurs RAL                                          | `src/products/ralColors.ts`                                                                                                                                                          |
| Textes (fr, en, de, nl)                                   | `messages/*.json`                                                                                                                                                                    |
| Pages                                                 | `src/app/[locale]/` : accueil, `teardrop`, `bike-camper`, `configurator`, `rental`, `contact`                                                                                        |
| Envoi des formulaires                                 | `src/app/api/{quote,rental,contact}/route.ts`                                                                                                                                        |
| Bandeau d'annonce (retiré de l'accueil le 31/12/2026) | composant `src/components/navigation/AnnouncementBanner.tsx`, texte dans `src/utils/bannerMessage.ts` ; exemple d'utilisation dans le commit `0701e77` (`src/app/[locale]/page.tsx`) |
| Scripts tiers (GTM, GA, widget AutoHub)               | `src/app/[locale]/layout.tsx`                                                                                                                                                        |
| Mentions légales, CGV, confidentialité                | `public/legals/` (docx + pdf)                                                                                                                                                        |

## Catalogue et configurateur

- Deux produits : `teardrop` (un modèle) et `bike-camper` (« caravane vélo », modèles `classic` et `premium`).
- Le prix de base est écrit à deux endroits : `product.basePrice` et `model.basePrice`. Les changer ensemble.
- `classic` et `premium` ont chacun leur copie complète des options. Un changement de prix ou d'option se fait en général dans les deux.
- États d'une option : `included` (comprise), `onDemand` (sur demande), `soldOut` / `comingSoon` (barrée), `disabled` (non cliquable).
- Photo d'une option : `public/<produit>/configurator/<picture>`. La casse compte en production (`.JPG` ≠ `.jpg`).

## Traductions

Tout texte ajouté va dans les **quatre** fichiers `fr`, `en`, `de`, `nl`, avec les mêmes clés. Une clé absente s'affiche telle quelle à l'écran. Le français est la langue par défaut.

## E-mails (Brevo)

- Variable : `BREVO_API_KEY` (définie dans Vercel pour les trois environnements).
- Le devis utilise le template Brevo n° 2 et part deux fois : au client et à `contact@nirvana-van.com`. Location et contact partent seulement en interne.
- ⚠️ La même clé sert partout : avec elle, un formulaire testé en local ou en préversion envoie un **vrai e-mail**. Sans elle, l'envoi renvoie une erreur 500, c'est normal.

## Domaine

DNS et boîtes mail chez OVH, site hébergé par Vercel.
