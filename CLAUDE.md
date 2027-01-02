# Nirvana Van

Site vitrine de Nirvana Van, fabricant artisanal de mini-caravanes : https://nirvana-van.com

Le site sert à obtenir des demandes (devis, contact). Il n'y a ni paiement en ligne, ni base de données, ni espace client.

⚠️ Ce repo est **public** : pas de secret ni de donnée client dans le code, les commits ou ce fichier.

## Règles de base

**Le SEO est la priorité n° 1 de chaque changement**, même visuel, même minuscule. Si une demande risque de faire perdre du référencement, le dire avant de coder et proposer une variante sans risque. Ordre des priorités : SEO, puis demandes de devis et de contact, puis lisibilité sur téléphone, puis esthétique.

1. Faire le plus petit changement possible. Ne rien toucher qui n'a pas été demandé.
2. Ne jamais inventer un prix, une dimension, un avis ou une info produit : demander.
3. Ne pas ajouter de paquet ni faire de mise à jour sans accord.
4. Vérifier chaque changement visible sur téléphone (390 px) et sur ordinateur (1440 px).
5. Réutiliser les composants et les couleurs du design system ci-dessous avant d'en créer.
6. Ne jamais mettre de chiffres de visites ou de ventes dans ce repo, il est public.

### Contrôle SEO, à faire avant chaque préversion

- **Adresses** : ne jamais changer ni supprimer une URL sans redirection permanente (308) vers la nouvelle.
- **Titre et description** : uniques par page et par langue, dans `messages/*.json` (clé `seo`). Viser environ 60 caractères pour le titre et 155 pour la description, avec le nom du produit au début.
- **Nouvelle page** : `generateMetadata` avec `pageMetadata()` (`src/utils/pageMetadata.ts`, qui gère canonical, hreflang et image de partage), ajout dans `src/app/sitemap.ts`, quatre langues, et au moins un lien depuis une autre page.
- **Titres dans la page** : un seul `h1`, puis `h2` pour les sections, `h3` dessous. Choisir la balise pour le sens, et la taille avec les styles. `Typography` produit un `<p>` par défaut, même avec `variant='h2'` : passer `html='h2'` pour un vrai titre.
- **Texte** : du vrai texte dans la page, jamais seulement dans une image. Il doit être présent dans le HTML dès le chargement, même s'il est replié (le masquer en CSS plutôt que de ne pas l'afficher).
- **Images** : `next/image` avec `sizes`, moins de 1 Mo, nom de fichier parlant, `alt` qui décrit la photo dans la langue de la page (`alt=''` seulement si elle est décorative). `priority` pour la grande image du haut, et pour elle seule.
- **Vitesse** : réserver la place des images et vidéos pour éviter les sauts, ne pas lancer de vidéo lourde au chargement, pas de nouveau script tiers sans accord.
- **Liens** : de vrais liens (`Link` de `@/i18n/routing`) avec un texte clair, pas un `onClick` sur un `div`.
- **Données structurées** : tenir à jour le JSON-LD de `src/app/[locale]/layout.tsx`, et n'y mettre que des informations vraies et visibles sur le site.
- **Suppression de contenu** : vérifier d'abord qu'une section retirée ne portait pas un texte utile aux recherches.

Dans chaque pull request, ajouter une ligne « Effet SEO : … » (positif, neutre ou risque).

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

Next.js 16 (App Router), React 19, TypeScript, Tailwind + MUI, next-intl, framer-motion.

| Sujet                                                 | Où                                                                                                                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Catalogue, options et **prix**                        | `src/products/products.ts`                                                                                                                                                           |
| Couleurs RAL                                          | `src/products/ralColors.ts`                                                                                                                                                          |
| Textes (fr, en, de, nl)                               | `messages/*.json`                                                                                                                                                                    |
| Pages                                                 | `src/app/[locale]/` : accueil, `teardrop`, `bike-camper`, `configurator`, `contact`                                                                                                  |
| Envoi des formulaires                                 | `src/app/api/{quote,contact}/route.ts`                                                                                                                                               |
| Bandeau d'annonce (retiré de l'accueil le 31/12/2026) | composant `src/components/navigation/AnnouncementBanner.tsx`, texte dans `src/utils/bannerMessage.ts` ; exemple d'utilisation dans le commit `0701e77` (`src/app/[locale]/page.tsx`) |
| Scripts tiers (GTM, GA, widget AutoHub)               | `src/app/[locale]/layout.tsx`                                                                                                                                                        |
| Mentions légales, CGV, confidentialité                | `public/legals/` (docx + pdf)                                                                                                                                                        |

## Design system

Déduit du site existant. Sources : `tailwind.config.ts`, `src/fonts.ts`, `src/components/atoms/`. En cas d'écart, le code fait foi : corriger cette section dans la même pull request.

**Esprit** : artisanal, clair, chaleureux. De grandes photos réelles, des fonds clairs, des coins très arrondis, peu d'ombres, une couleur d'accent par produit.

### Couleurs

| Nom Tailwind            | Valeur                | Usage                                                     |
| ----------------------- | --------------------- | --------------------------------------------------------- |
| `orange`                | `#F2712A`             | Marque, Teardrop, boutons par défaut                      |
| `green`                 | `#00B291`             | Tout ce qui concerne la caravane vélo                     |
| `dark` / `dark-lighter` | `#1A1A1A` / `#212121` | Texte, pied de page                                       |
| `white`                 | `#FFFFFF`             | Fond des sections                                         |
| `grey`                  | `#F5F5F5`             | Fond des cartes, bordure des champs                       |
| `greyDark`              | `#D9D9D9`             | Gris soutenu (en réserve)                                 |
| `bg-2` / `bg-3`         | `#FAF6F3` / `#EBE0D8` | Beiges de marque ; `bg-2` est le fond de page (`bg-bg-2`) |

- **Un produit = une couleur** : lire `product.color` dans `products.ts`, ne pas l'écrire en dur. Orange pour la Teardrop, vert pour le vélo, y compris dans les dessins.
- Sur un fond orange ou vert, texte en `dark` : le blanc y est difficile à lire.
- Préférer les fonds clairs aux grands blocs sombres, et le gris `grey` pour les cartes.
- `fg-1`, `fg-2`, `fg-3`, `bg-blue` et les dégradés `flavor`, `spotify`, `plugntotte` de `globals.scss` viennent d'un ancien modèle : ne pas s'en servir.

### Typographie

- **Kobe11** (`font-kobe11`) : police par défaut, textes, titres de section, menu.
- **Acorn** (`font-acorn`) : grand titre du haut de page, noms de produits, boutons.
- Ne pas ajouter de troisième police.

| Élément                                  | Style                                                      |
| ---------------------------------------- | ---------------------------------------------------------- |
| Titre principal (`HeroTitle`)            | Acorn, blanc sur photo, jusqu'à `text-7xl` sur grand écran |
| Titre de section (`SectionTitle`)        | Kobe11 medium, centré, `text-2xl` puis `md:text-4xl`       |
| Nom de produit (`Typography` `h2-acorn`) | Acorn medium, `text-2xl` puis `md:text-3xl`                |
| Sous-titre (`h3` / `h4`)                 | `text-xl md:text-2xl` léger / `text-lg md:text-xl` medium  |
| Texte (`body1` / `body2`)                | Léger, `text-xl` / `text-lg`                               |
| Petit texte (`caption` / `caption2`)     | `text-sm`, léger / medium                                  |

### Mise en page

- Section type : `<Section className='bg-white'><Container className='flex-col'><SectionTitle … />…</Container></Section>`.
- `Section` limite la largeur à `max-w-6xl`. `Container` donne les marges (`px-8 py-8`, `xl:py-12`) et l'écart (`gap-4`) : ne pas ajouter de marges à la main entre les sections, pour garder des écarts égaux.
- Menu du haut et pied de page : `max-w-7xl`. Menu haut de 80 px (`h-20`).
- Espacements courants : `gap-2`, `gap-4`, `gap-8` ; intérieur des cartes `p-6` ou `p-8`.
- Écrire d'abord pour téléphone, puis `md:` (768 px) et `lg:` (1024 px, passage au menu ordinateur).

### Formes et composants

- **Cartes, grandes photos, champs** : `rounded-3xl`. **Boutons et liste de langues** : `rounded-full`. Éviter les autres arrondis.
- **Ombres** : seulement le menu du haut, le menu latéral et les fenêtres.
- **`Button`** : `filled` pour l'action principale, `outlined` pour la secondaire. Tailles `small`, `medium`, `large` (`large` pour les appels à l'action). Une seule action principale par section.
- **`Input`, `Select`, `Textarea`, `Checkbox`, `Radio`** : passer `color` selon le produit.
- **Icônes** : `@mui/icons-material` uniquement. Une icône seule dans un lien ou un bouton a un `aria-label`.
- **Dessins techniques** : SVG, trait noir fin, cotes dans la couleur du produit, valeurs en texte HTML.
- **Photos** : vraies photos de l'atelier, des caravanes ou des clients, `object-cover`. La caravane reste entière et le texte ne passe pas dessus. Retirer les données GPS avant l'ajout (le repo est public).

### Mouvement

- `Transition` pour l'apparition des titres (0,75 s). Survols et menus : 0,3 s, `easeInOut`.
- Une animation ne doit jamais cacher un contenu important, ni retarder la grande image du haut.

### Ton

Français simple et chaleureux. Vouvoiement du client, « nous » pour l'atelier. Phrases courtes et concrètes, sans superlatif invérifiable. Mêmes règles dans les quatre langues.

## Catalogue et configurateur

- Deux produits : `teardrop` (un modèle) et `bike-camper` (« caravane vélo », modèles `classic` et `premium`).
- Le prix de base est écrit à deux endroits : `product.basePrice` et `model.basePrice`. Les changer ensemble.
- `classic` et `premium` ont chacun leur copie complète des options. Un changement de prix ou d'option se fait en général dans les deux.
- États d'une option : `included` (comprise), `onDemand` (sur demande), `soldOut` / `comingSoon` (barrée), `disabled` (non cliquable).
- La photo du modèle prend la couleur choisie (`configurator/components/modelPhoto.tsx`) grâce à deux calques par modèle dans `public/configurator-color/`. Si la photo d'un modèle change, il faut refaire ses calques.
- Photo d'une option : `public/<produit>/configurator/<picture>`. La casse compte en production (`.JPG` ≠ `.jpg`).

## Traductions

Tout texte ajouté va dans les **quatre** fichiers `fr`, `en`, `de`, `nl`, avec les mêmes clés. Une clé absente s'affiche telle quelle à l'écran. Le français est la langue par défaut.

## E-mails (Brevo)

- Variable : `BREVO_API_KEY` (définie dans Vercel pour les trois environnements).
- Le devis utilise le template Brevo n° 2 et part deux fois : au client et à `contact@nirvana-van.com`. Le formulaire de contact part seulement en interne.
- ⚠️ La même clé sert partout : avec elle, un formulaire testé en local ou en préversion envoie un **vrai e-mail**. Sans elle, l'envoi renvoie une erreur 500, c'est normal.

## Domaine

DNS et boîtes mail chez OVH, site hébergé par Vercel.
