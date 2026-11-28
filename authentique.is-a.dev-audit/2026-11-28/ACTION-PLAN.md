# Plan d'action SEO, mise à jour du 28 novembre 2026

Score : **71/100** (36 au 24/11). Objectif : **80 et plus** d'ici fin décembre.

Chaque action indique comment savoir si elle a marché.

## Semaine 1 : débloquer l'indexation et la fiche Google (à faire par toi)
| # | Action | Comment vérifier |
|---|---|---|
| 1 | Search Console : soumettre `sitemap.xml`, puis demander l'indexation de `/` et `/cv/` dans « Inspection de l'URL » | La recherche `site:authentique.is-a.dev` affiche au moins 1 résultat sous 7 à 14 jours |
| 2 | Fiche Google : supprimer l'adresse « 265 24 57 », passer en **zone de service** (Ouagadougou + Burkina Faso), vérifier les horaires | La fiche n'affiche plus de repère à Bobo |
| 3 | Fiche Google : répondre à l'avis de Delphine, ajouter les 4 services, publier un premier post | La réponse et les services sont visibles sur Maps |
| 4 | Ancien site Netlify : ajouter un fichier `_redirects` contenant `/* https://authentique.is-a.dev/:splat 301!` | `curl -I authentique-d.netlify.app` répond 301 |
| 5 | GitHub (les deux comptes) : nom « Authentique-dev », bio « Création de sites web à Ouagadougou », lien vers le site | Le lien vers le site est visible sur les deux profils |
| 6 | Bing Webmaster Tools : importer le site depuis Search Console | Le site est déclaré dans Bing |

## Semaine 1 : corrections du code (je peux les faire)
| # | Action | Comment vérifier |
|---|---|---|
| 7 | `/cv` : chemins absolus pour le CSS et le JS, ou `trailingSlash` | `/cv` s'affiche avec sa mise en forme |
| 8 | Données structurées : `founder` déplacé sur l'organisation, `dateModified` et `lastmod` mis à jour, second GitHub dans `sameAs` | Le test des résultats enrichis (Rich Results Test) ne signale aucune erreur |
| 9 | Meta description orientée client (proposition dans le rapport) | La nouvelle description apparaît dans les résultats Google |
| 10 | Espace manquant dans le H1, « Écris-moi » remplacé par « Écrivez-moi », pré-remplissage des 2 liens WhatsApp restants | Vérification dans le code de la page |
| 11 | `llms.txt` complet (4 services, URL des projets, fiche Google), paragraphe « Qui est Authentique-dev ? » de 150 mots | Relecture du fichier en ligne |
| 12 | Mentions légales et politique de confidentialité, nécessaires puisque GTM tourne | Les pages répondent 200 et sont liées dans le pied de page |

## Semaines 2-3 : preuves (j'ai besoin de tes infos)
| # | Action | Ce que tu dois m'envoyer |
|---|---|---|
| 13 | Prix « à partir de … FCFA » et délais sur les 4 offres et dans la FAQ | Tes prix et tes délais |
| 14 | Avis clients : afficher l'avis de Delphine (avec son accord) et 2 autres témoignages | Les textes, avec l'accord des clients |
| 15 | Études de cas Allo-Gaz et Boutik : problème, solution, résultat, captures | 2-3 phrases et des captures pour chacun |
| 16 | Page `/creation-site-web-ouagadougou/` (1 000 à 1 200 mots) | Les points 13 à 15 |

## Mois 2 : autorité
| # | Action | Comment vérifier |
|---|---|---|
| 17 | 10 avis Google (demande par WhatsApp après chaque livraison) | Nombre d'avis sur la fiche |
| 18 | Pages LinkedIn et Facebook « Authentique-dev », liées depuis le site | Ces profils apparaissent sur une recherche « authentique dev » |
| 19 | Inscription sur Sortlist, AlloContact, Codeur.com, GoAfrica, Twine et Malt | Profils publiés avec un lien vers le site |
| 20 | Article « Combien coûte un site web à Ouagadougou en 2026 ? » | Impressions sur cette requête dans Search Console |
| 21 | Image Open Graph de 1200×630 | Aperçu correct quand on partage le lien sur WhatsApp |

## Performance (en continu)
| # | Action | Comment vérifier |
|---|---|---|
| 22 | Charger Three.js après le premier affichage et le couper sur les mobiles faibles | Blocage du navigateur (TBT) sur mobile sous 600 ms dans Lighthouse |
| 23 | Charger GTM après le chargement de la page, et Lenis seulement quand le navigateur est libre | Tâches longues réduites dans Lighthouse |
| 24 | Images responsives (`srcset`) pour la frise, le pied de page et la section projets | Poids de la page sous 1,6 Mo |

## Suivi
- **Chaque semaine :** Search Console (pages indexées, requêtes, clics) et nombre d'avis Google.
- **Dans 1 mois :** relancer `/seo audit` et capturer une référence avec `/seo drift baseline https://authentique.is-a.dev/`.
