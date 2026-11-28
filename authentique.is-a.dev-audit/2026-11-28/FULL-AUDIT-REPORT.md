# Audit SEO n°2 : authentique.is-a.dev

**Date :** 28 novembre 2026 (premier audit : 24 novembre 2026)
**Marque :** Authentique-dev, Emmanuel Baguemzanre, création de sites web à Ouagadougou
**Type d'activité :** prestataire de services locaux (zone de service), plus recherche de collaborateurs

---

## Résumé

### Score de santé SEO : **71 / 100** (36 au premier audit, soit +35)

| Catégorie | Poids | 24/11 | 28/11 | Évolution |
|---|---|---|---|---|
| SEO technique | 22 % | 38 | **84** | +46 |
| Qualité du contenu | 23 % | 36 | **63** | +27 |
| SEO on-page | 20 % | 40 | **70** | +30 |
| Données structurées | 10 % | 0 | **82** | +82 |
| Performance | 10 % | ~55 | **64** | +9 |
| Recherche IA (GEO) | 10 % | 27 | **52** | +25 |
| Images | 5 % | 67 | **82** | +15 |
| **Total pondéré** | | **36** | **71** | **+35** |

Scores à part, non pondérés :

| | 24/11 | 28/11 |
|---|---|---|
| SEO local et fiche Google | 23 | **41** |
| Expérience de recherche (SXO) | 52 (26/11) | **65** |
| Préparation aux agents IA | ~20 | **58** |
| Expérience utilisateur | 7,5/10 | **8,2/10** |

Le site est maintenant **techniquement prêt** : Google et les IA peuvent le lire, le comprendre et le relier à ta fiche.

Le score est freiné par trois choses qui se jouent **hors du code** :
1. le site n'est **toujours pas indexé** ;
2. ta **fiche Google** affiche encore une adresse à Bobo-Dioulasso ;
3. il manque des **preuves** : prix, avis, études de cas.

### Les 5 problèmes qui restent les plus importants
1. **Site non indexé** : `site:authentique.is-a.dev` ne donne aucun résultat. Tant que c'est le cas, aucun classement n'est possible.
2. **Fiche Google** :
   - l'adresse affichée est « 265 24 57, Bobo-Dioulasso », avec un repère sur la carte à Bobo ;
   - le site, lui, dit Ouagadougou ;
   - c'est la seule vraie contradiction qui reste entre ton nom, ton adresse et ton téléphone.
3. **Aucun prix ni délai** : les 4 offres affichent « Sur devis gratuit », et la FAQ répond « ça dépend ». Face aux concurrents qui affichent des fourchettes (zisima, Kolonell), Google et les IA n'ont rien à citer.
4. **Section « Avis clients » vide** : un seul avis Google (4,0), et aucun témoignage sur le site.
5. **Ancien site Netlify toujours en ligne** : `authentique-d.netlify.app` n'a ni redirection ni noindex, ce qui crée un risque de doublon.

### Les 5 corrections rapides
1. Search Console : demander l'indexation de `/` et `/cv/` (5 min).
2. Fiche Google : supprimer l'adresse et passer en zone de service, centrée sur Ouagadougou (10 min).
3. Rediriger l'ancien site Netlify vers le nouveau domaine (5 min).
4. Corriger le bug de `/cv` sans « / » final (chemins CSS et JS relatifs cassés), mettre à jour `dateModified` et le `lastmod` du sitemap, et corriger `founder` sur Person (15 min, je peux le faire).
5. Mettre à jour les deux profils GitHub : nom « Authentique-dev », bio, ville et lien vers le site (10 min).

---

## 1. SEO technique : 84/100 (38 au premier audit)
Détails : `findings/technical.md`

**Corrigé**
- `robots.txt` et `sitemap.xml` sont valides.
- Le canonical est présent sur `/` et sur `/cv/`.
- Le H1 est écrit dans le HTML.
- Les sections générées en JavaScript existent aussi en version statique.
- Open Graph, favicon, JSON-LD, page 404 en noindex, en-têtes de sécurité et `llms.txt` sont en place.
- Les 43 liens de la page sont valides et il n'y a aucun ID en double dans le DOM.

**Ouvert**

| Gravité | Problème | Correction |
|---|---|---|
| Élevée | `authentique-d.netlify.app` répond 200, sans redirection | `_redirects` : `/* https://authentique.is-a.dev/:splat 301!` |
| Élevée | `/cv` (sans `/`) charge `/style.css`, qui renvoie 404 | Chemins absolus `/cv/style.css`, `/cv/app.js`, ou `trailingSlash: true` dans vercel.json |
| Faible | `lastmod` et `dateModified` restés au 24/11 | Mettre à jour à chaque modification |
| Faible | `og:image` vertical (731×1300) | Image 1200×630 |
| Faible | Pas de CSP | La tester d'abord en mode Report-Only |

## 2. Qualité du contenu : 63/100 (36) · SEO on-page : 70/100 (40)
Détails : `findings/content.md`

E-E-A-T : 50 (38). Préparation à la citation par les IA : 56 (22). 1 386 mots rendus, dont 88 % visibles sans JavaScript.

**Corrigé**
- Les 4 offres de services sont en place.
- Le H1 est réel, le titre est bon et le contenu n'est plus mince.
- Le vouvoiement est utilisé.
- Le vocabulaire local est présent (Mobile Money, Orange Money, Moov Money).
- Les messages WhatsApp sont pré-remplis.

**Ouvert**
- **Élevée :** pas de prix ni de délais, pas de témoignages, pas d'études de cas, et pas de page `/creation-site-web-ouagadougou/`.
- **Moyenne :**
  - la meta description reste centrée sur ton profil ;
  - le prix IA 2025 n'a pas de source ;
  - il n'y a ni mentions légales ni politique de confidentialité, alors que **Google Tag Manager tourne** sur le site ;
  - le JavaScript remplace les titres statiques par des versions courtes : les H3 de la frise disparaissent.
- **Faible :**
  - « Écris-moi » dans le pied de page ;
  - le H1 extrait se lit « …Ouagadougouauthentique », faute d'espace ;
  - le bloc « en chiffres » donne une image d'étudiant.

Meta description proposée (158 caractères) :
« Site vitrine, boutique en ligne avec Mobile Money ou application de gestion pour votre activité au Burkina Faso. Devis gratuit et réponse rapide sur WhatsApp. »

## 3. Données structurées : 82/100 (0)
Détails : `findings/schema.md`

**Valide :** WebSite, ProfilePage, Person, ProfessionalService avec son catalogue de services, Organization pour Allo Gaz, et WebApplication sur `/cv/`.

**À corriger**
- `founder` est utilisé sur Person, alors que cette propriété est réservée à Organization. Il faut l'inverser : `founder` doit être posé sur l'organisation et pointer vers la personne.
- Le type `City` utilisé pour `homeLocation` est atypique.
- Les offres n'ont pas de prix.
- Pas d'horaires d'ouverture ni de `priceRange`.

Pas de balisage Review ou AggregateRating : les avis publiés sur ton propre site n'y ont pas droit.

## 4. Performance : 64/100 (~55)
Détails : `findings/performance.md`. Mesures Lighthouse de labo, médiane de 3 passages sur mobile et de 2 sur ordinateur.

| | Mobile (24/11, puis 28/11) | Ordinateur (24/11, puis 28/11) |
|---|---|---|
| Score | 62 → **66** | 32 → **60** |
| Affichage du contenu principal (LCP) | 2,8 s → **1,9 s** | 4,7 s → **0,8 s** |
| Blocage du navigateur (TBT) | 2 290 → 1 698 ms | 740 → 1 185 ms |
| Stabilité de l'affichage (CLS) | 0,008 → 0 | 0,003 → 0 |

- Plus aucune ressource ne bloque l'affichage.
- Le vrai frein reste le JavaScript : Three.js (1,3 s, jusqu'à 7 s dans le pire passage), le script de la page (3,7 s), Lenis et GTM (environ 330 ms).
- Le score mobile varie beaucoup d'un passage à l'autre : 33, 66, puis 69.

## 5. Images : 82/100 (67) · Visuel : 8,2/10 (7,5)
Détails : `findings/visual.md`

- Les textes alternatifs, le WebP et le chargement différé sont corrigés.
- On comprend l'offre et on voit le bouton « Devis WhatsApp » en moins de 3 secondes, sur ordinateur comme sur mobile.

**Ouvert**
- Pas d'images responsives (`srcset`) : les images de la frise font 1 420 px alors qu'elles s'affichent à 268 px.
- Certaines zones tactiles sont trop petites : liens dans les cartes, navigation sur ordinateur.
- La section Avis est vide visuellement.
- Les pieds de carte des Services ne sont pas alignés.
- `timeline/07.webp` mesure 1 254×1 254 alors que ses dimensions déclarées sont 1 420×1 016.

## 6. Recherche IA (GEO) : 52/100 (27)
Détails : `findings/geo.md`. Préparation aux agents IA : 58/100.

| | Google (aperçu IA) | ChatGPT | Claude | Perplexity | Bing Copilot |
|---|---|---|---|---|---|
| Score | 20 | 45 | 45 | 40 | 35 |

Le score Google est plafonné tant que le site n'est pas indexé.

**Ouvert**
- **Aucune présence hors site** : pas de LinkedIn ni de Facebook.
- **GitHub** :
  - `authentiquestudioweb` a encore la bio « Authentique studio web » et le champ site web vide ;
  - `AUthENTIQUEyeager` n'a ni nom ni lien vers le site.
- **Passages citables** : il manque un bloc « Qui est Authentique-dev ? » de 130 à 170 mots, et la FAQ est évasive.
- **`llms.txt` incomplet** :
  - 3 services listés au lieu de 4 ;
  - aucune URL de projet ;
  - pas de lien vers ta fiche Google.
- Pas de version Markdown (`/index.md`) pour les agents IA.

## 7. SEO local : 41/100 (23)
Détails : `findings/local.md`, avec un plan sur 30 jours.

| Élément | Site | Fiche Google | État |
|---|---|---|---|
| Nom | Authentique-dev | Authentique-dev | ✅ |
| Téléphone | +226 65 18 90 25 | 65 18 90 25 | ✅ |
| Site web | — | authentique.is-a.dev | ✅ |
| Ville | Ouagadougou | **Bobo-Dioulasso** (adresse « 265 24 57 », repère sur la carte) | ❌ |
| Avis | lien vers la fiche | 1 avis (4,0) | ⚠️ |

Concurrents dans le pack local :
- Web Sahel : 5 avis ;
- BAKO & N'DO : 29 avis ;
- Dream Tech : 2 avis.

Le seuil pour entrer dans ce pack est donc **bas** : 5 à 10 avis suffisent pour compter.

## 8. Expérience de recherche (SXO) : 65/100 (52)
Détails : `findings/sxo.md`

| Profil | 26/11 | 28/11 |
|---|---|---|
| Comparateur de prix | 28 | 41 |
| Futur e-commerçant | 30 | 52 |
| École / association | 37 | 54 |
| Commerçant pressé | 44 | 57 |
| Recruteur tech | 63 | 67 |
| Recherche de marque | 72 | 78 |

L'écart de type de page passe de « modéré à élevé » à **moyen**. Google lit encore la page comme un profil : ProfilePage dans les données structurées, `og:type` à `profile`, H1 bâti sur ton nom. Une page de service dédiée reste nécessaire.

---

## Limites
- Il n'y a aucune donnée terrain (Search Console, CrUX, GA4) : l'API n'est pas connectée.
- Il n'y a ni volumes de recherche ni positions exactes (DataForSEO n'est pas configuré).
- Les résultats Google sur « création site web Ouagadougou » datent du 26/11.
- La fiche Google a été lue sur la page publique de Google Maps, pas dans ton tableau de bord.
- Le rendu des pages s'est fait avec le bac à sable du navigateur activé.
