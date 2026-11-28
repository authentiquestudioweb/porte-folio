# Analyse SXO (2e passage) : https://authentique.is-a.dev/

**Date :** 28 novembre 2026
**Mot-clé cible :** « création site web Ouagadougou »
**Mot-clé secondaire :** « authentique dev » (recherche de marque)
**Score SXO : 65/100**, contre 52/100 le 26/11, soit **+13 points**. Ce score est indépendant du score de santé SEO.

**Comment la page a été lue**
- Page rendue dans un vrai navigateur (Chromium, bac à sable actif) le 28/11/2026 à 11:01 UTC.
- Contenu en ligne identique à `index.html` (commit `aa932c9`).
- Le site compte 1 336 mots après rendu et ne dépend pas de JavaScript pour son texte : seulement 15 % du texte n'apparaît qu'au rendu.

---

## 1. Verdict principal : le décalage de type de page passe de « modéré à élevé » à « modéré »

| | 26/11 | 28/11 |
|---|---|---|
| Type de ta page | Portfolio personnel | **Page d'accueil mixte** : portfolio, catalogue de services et page de contact |
| Ce que Google attend | Fiche Google locale + page de service (offre, prix, devis, avis) | Inchangé |
| Gravité du décalage | MOYEN à ÉLEVÉ | **MOYEN** |

**Ce qui a changé.** La page présente maintenant 4 offres, une méthode en 4 étapes, une section avis, une FAQ et des boutons de devis partout. Un client qui arrive sur la page comprend désormais ce que tu vends. C'est le progrès le plus important.

**Ce qui reste.** Google classe toujours la page comme un **profil**. Plusieurs signaux le montrent :
- `ProfilePage` est le type principal des données structurées ;
- `og:type` vaut `profile` ;
- le H1 est construit sur ton nom : « Authentique-dev : Emmanuel Baguemzanre, développeur web à Ouagadougou » ;
- le mot affiché en très grand est « AUTHENTIQUE » ;
- le parcours (« mon parcours jusqu'ici », « du code au studio ») passe **avant** les services.

Les pages de service qui se classent (binkoo, venegre) ont trois choses que tu n'as pas encore :
1. **une URL dédiée** au service ;
2. **des prix ou des fourchettes** ;
3. **des réalisations détaillées**.

**Ce qu'il reste à combler pour le type de page**

| Manque | Pourquoi c'est important | Où le corriger |
|---|---|---|
| Une page de service dédiée `/creation-site-web-ouagadougou/` | Une page d'accueil personnelle ne peut pas viser à la fois le nom, le recrutement et « création site web Ouagadougou ». Les concurrents classés ont une URL par service. | Nouvelle page |
| Des prix ou fourchettes en FCFA | La question « Combien coûte la création d'un site web ? » et le guide de zisima (3e position) montrent que Google met en avant des **réponses chiffrées**. Les articles de Kolonell qui ressortent aussi donnent des fourchettes, par exemple 400 000 à 900 000 FCFA pour le site d'une ONG. Ta réponse « Le prix dépend… devis gratuit » ne peut pas être reprise en extrait. | Les 4 blocs « Tarif » et la 1re question de la FAQ (le commentaire `<!-- PRIX : … -->` est déjà en place) |
| Des études de cas | Allo-Gaz et Boutik sont cités en une ligne et renvoient vers GitHub ou l'application. Aucune page ne montre de capture, le problème, la solution et le résultat. | La section Projets et la future page de service |
| Les délais | La FAQ répond « Le délai est fixé avec vous dans le devis ». Les concurrents donnent des durées (Kolonell : 5 à 8 semaines pour un site vitrine). | Blocs Services et FAQ |
| La preuve par les avis | La section « Avis clients » ne contient aucune note, aucun nombre d'avis et aucune citation : seulement deux liens vers ta fiche Google, qui a 1 avis. Le commentaire `<!-- TÉMOIGNAGES -->` attend encore son contenu. | Section `#avis` |

---

## 2. Ce que Google affiche (repris du 26/11)

Les résultats Google n'ont **pas été relus** : ceux du 26/11 sont repris tels quels.

**Fonctionnalités de la page de résultats**
- **Pack local** en tête :
  - Web Sahel : 5,0, 5 avis ;
  - BAKO & N'DO Web Consulting : 4,8, 29 avis ;
  - Dream Tech Burkina : 5,0, 2 avis.
- Aperçu IA présent.
- Question « Combien coûte la création d'un site web ? ».
- Aucune annonce.

**Résultats classiques**

| # | Résultat | Type de page |
|---|---|---|
| 1 | Sortlist | Annuaire |
| 2 | Facebook | Formation |
| 3 | zisima | Guide des prix |
| 4 | binkoo | **Page de service** |
| 5 | wakatt | Blog |
| 6 | AlloContact | Annuaire |
| 7 | bakondo | Blog d'agence |
| 8 | venegre | **Page de service avec devis** |

Aucun type ne domine : les pages de service font environ 38 % des résultats, les annuaires 25 % et les guides et blogs 37 %.

**Ce que montre une recherche complémentaire du 28/11 (index web général, pas Google)**
- **Kolonell** publie de nombreux guides chiffrés sur Ouagadougou en 2026 : délais, budgets et choix d'une agence.
- **Sortlist**, **Twine**, **Malt**, **GoAfrica** et **Infomaniak** (agences partenaires) sont des annuaires de prestataires.
- Cela confirme que les recherches sur les **prix et les délais** sont disputées par du contenu éditorial chiffré.

**Recherche de marque « authentique dev »**
- Elle ne fait toujours pas ressortir le site dans l'index général.
- Le 26/11, la fiche Google apparaissait déjà sur le côté.
- Il faut attendre l'indexation et la vérifier dans Search Console (inspection d'URL).

**« développeur web Ouagadougou »** reste une recherche d'emploi. Ce n'est pas un mot-clé à viser pour trouver des clients.

---

## 3. Ce que veulent les visiteurs (mis à jour)

| # | Besoin observé | Signal d'origine | Ce que la page fait maintenant | Ce qui manque |
|---|---|---|---|---|
| 1 | Le **commerçant pressé** veut un site vite, et quelqu'un de fiable | Pack local, formulaires de devis chez venegre et binkoo | « Devis gratuit » dans le menu, « devis whatsapp » dans le héros, méthode en 4 étapes | Un délai chiffré et des avis visibles sur la page |
| 2 | Le **comparateur de prix** veut connaître son budget avant d'appeler | Question « Combien coûte… », zisima en 3e position, guides Kolonell | La question est dans la FAQ | Aucun chiffre : le besoin n'est pas satisfait |
| 3 | Le **futur e-commerçant** veut vendre avec Mobile Money | Question sur le commerce électronique, page e-commerce de venegre | Offre « Boutique en ligne », réponse sur Orange Money et Moov Money, exemple Allo-Gaz | Prix, étude de cas Allo-Gaz avec captures |
| 4 | L'**acheteur qui passe par un annuaire** veut comparer avis et réalisations | Sortlist, AlloContact | Projets et lien vers les avis Google | Note ou nombre d'avis, citations, présence sur les annuaires |
| 5 | L'**école ou l'association** veut un site simple | Description de la fiche Google, offre de site associatif d'OVHcloud | Citée dans l'offre « Site vitrine », réponses sur l'hébergement et la modification du site | Une offre ou un exemple dédié |

Ces besoins couvrent la découverte (2), la comparaison (3, 4, 5) et la décision (1).

---

## 4. Écarts avec les concurrents : score SXO 65/100

| Dimension | 26/11 | 28/11 | Constat |
|---|---|---|---|
| Type de page | 5/15 | **8/15** | La page d'accueil est devenue hybride avec un vrai catalogue d'offres. Mais `ProfilePage`, `og:type=profile`, un H1 centré sur le nom et le parcours placé avant les services la font encore lire comme un profil. Il n'existe toujours pas de page de service dédiée. |
| Profondeur du contenu | 5/15 | **9/15** | 1 336 mots contre environ 490 : 4 offres avec 3 points chacune, une méthode en 4 étapes, une FAQ de 6 questions sur le prix, les délais, Mobile Money, l'hébergement, la modification du site et le travail à distance. **Toujours aucun prix, aucun délai chiffré, aucune étude de cas.** |
| Expérience utilisateur | 9/15 | **11/15** | Le bouton « Devis gratuit » est dans le menu, et le devis WhatsApp est proposé à 5 endroits, avec un message pré-rempli. Il reste trois freins : (1) à 1 seconde, la capture desktop montre encore l'écran de chargement et un héros réduit à « AUTHENTIQUE » ; (2) la promesse « Sites web · boutiques · applications » est écrite en petit ; (3) « collaborer » et « devis whatsapp » se partagent le héros et s'adressent à deux publics différents. |
| Données structurées | 11/15 | **13/15** | `ProfessionalService` contient un `OfferCatalog` avec 4 `Offer` et leurs `Service`, et le bloc est valide. Il manque un `priceSpecification` ou `priceRange`. Le type principal reste `ProfilePage`, et il n'y a pas de `FAQPage` (aucun extrait enrichi à en attendre, mais utile pour la lecture par l'IA). |
| Médias | 11/15 | **11/15** | Inchangé : visuels et 3D forts, mais aucune capture des sites réalisés dans Services ou Projets. |
| Autorité | 4/15 | **6/15** | Ce qui a progressé : une section avis qui renvoie à la fiche Google, « Projets 4 / Prix IA 1 » dans le héros, Allo-Gaz cité comme exemple. Ce qui manque encore : la note, le nombre d'avis, les citations, l'ancienneté, des logos de clients. 1 avis contre 5 à 29 chez les concurrents du pack local. |
| Fraîcheur | 7/10 | **7/10** | `dateModified` est resté à **2026-11-24** alors que le contenu a changé le 28/11 (en-tête `last-modified` : 28/11). Il faut mettre la date à jour. |
| **Total** | **52** | **65** | |

---

## 5. Score par profil de visiteur (6 profils)

Les profils sont classés du plus faible au plus fort.

| Profil | Pertinence | Clarté | Confiance | Action | Total | 26/11 |
|---|---|---|---|---|---|---|
| Comparateur de prix | 10 | 5 | 9 | 17 | **41/100** | 28 |
| Futur e-commerçant | 14 | 11 | 9 | 18 | **52/100** | 30 |
| École / association | 14 | 13 | 9 | 18 | **54/100** | 37 |
| Commerçant pressé | 15 | 12 | 9 | 21 | **57/100** | 44 |
| Recruteur tech | 19 | 16 | 15 | 17 | **67/100** | 63 |
| Prospect qui cherche « authentique dev » | 21 | 20 | 15 | 22 | **78/100** | 72 |

Les quatre profils clients gagnent entre 13 et 22 points. Mais la **confiance reste bloquée à 9/25** pour tous : il n'y a ni avis visible, ni étude de cas, ni prix. C'est aujourd'hui le frein commun.

**Améliorations, en commençant par le profil le plus faible**

1. **Comparateur de prix (41)**
   - Dans les 4 blocs « Tarif », remplacer « Sur devis gratuit » par « À partir de … FCFA · délai … » :
     - Site vitrine : à partir de X FCFA, 2 à 3 semaines ;
     - Boutique en ligne : à partir de Y FCFA ;
     - Application de gestion : sur devis, à partir de Z FCFA ;
     - Automatisation : à partir de W FCFA.
   - Commencer la réponse à « Combien coûte la création d'un site web ? » par une fourchette en FCFA, puis renvoyer vers le devis.
   - Publier l'article « Combien coûte un site web à Ouagadougou en 2026 ? » (zisima et Kolonell occupent cette recherche).
2. **Futur e-commerçant (52)**
   - Créer une étude de cas « Allo-Gaz : commande et livraison de gaz en ligne » avec 3 captures sur mobile, le parcours de commande, le moyen de paiement et un résultat (commandes, zone couverte).
   - Ajouter « Paiement Orange Money / Moov Money » dans le titre de l'offre Boutique.
3. **École / association (54)**
   - Ajouter dans « Site vitrine » une ligne « Formule école / association : actualités, calendrier, contact parents », avec un prix.
   - Ajouter un exemple ou une maquette.
4. **Commerçant pressé (57)**
   - Dans le héros, écrire sous le nom une phrase visible en gros : « Je crée votre site web à Ouagadougou, devis gratuit en 24 h ».
   - Mettre « devis whatsapp » en bouton principal et « collaborer » en lien secondaire.
   - Afficher « ★ 5,0 · N avis Google » et 2 citations dans `#avis`.
   - Raccourcir ou supprimer l'écran de chargement au-dessus de la ligne de flottaison.
5. **Recruteur tech (67)**
   - Le profil est servi par la carte « Mon profil ». Ajouter un lien vers le CV PDF ou LinkedIn.
6. **Recherche de marque (78)**
   - Rien de bloquant sur la page.
   - Vérifier l'indexation dans Search Console et relier la fiche Google au site (champ « site web »).

---

## 6. Actions prioritaires (mises à jour)

| Priorité | Action | Impact SXO estimé |
|---|---|---|
| 1 | **Créer `/creation-site-web-ouagadougou/`**. Contenu : H1 « Création de site web à Ouagadougou », les 4 offres avec « à partir de » et délais, méthode, 2 études de cas, FAQ chiffrée, bouton devis WhatsApp, données `Service` et `Offer` avec `priceSpecification`. La relier depuis le bloc Services de l'accueil. | Type de page : 8 vers 13 ; contenu : 9 vers 13 |
| 2 | **Afficher des prix ou fourchettes** sur l'accueil (blocs Tarif et FAQ), même indicatifs. | Comparateur de prix : +15 environ |
| 3 | **Fiche Google : viser 10 avis ou plus**, puis afficher la note, le nombre d'avis et 2 ou 3 témoignages dans `#avis`. | Autorité : 6 vers 10 ; meilleure place dans le pack local |
| 4 | **Études de cas Allo-Gaz et Boutik** avec captures (Médias : 11 vers 14). | Médias et confiance |
| 5 | **Héros** : promesse en clair en gros caractères, devis WhatsApp en bouton principal, écran de chargement raccourci. Remonter Services au-dessus du parcours, ou au moins sous le héros sur mobile. | Expérience utilisateur : 11 vers 13 |
| 6 | **Mettre `dateModified` au 2026-11-28** dans le JSON-LD `ProfilePage`. | Fraîcheur |
| 7 | **T'inscrire sur les annuaires** classés en première page : Sortlist, AlloContact, GoAfrica, Twine, Malt. | Visibilité hors du site |

Défaut mineur : dans la version accessible, le H1 se termine par le mot décoratif « authentique » collé au texte (« …Ouagadougouauthentique »). Il faut sortir ce mot du `<h1>` ou le marquer `aria-hidden`.

**Pour aller plus loin avec l'outil**
- `/seo content-brief "création site web Ouagadougou"` pour le plan de la page de service.
- `/seo schema` pour les données Service, Offer et `priceSpecification`.
- `/seo local` et `/seo maps` pour le suivi des avis et du pack local.
- `/seo content` pour approfondir la confiance (E-E-A-T) et les études de cas.

---

## 7. Données structurées pour `audit-data.json` (catégorie Search Experience)

```json
{
  "category": "Search Experience",
  "date": "2026-11-28",
  "keyword": "création site web Ouagadougou",
  "secondary_keyword": "authentique dev",
  "sxo_gap_score": 65,
  "previous_sxo_gap_score": 52,
  "page_type": {"target": "Page d'accueil mixte (portfolio + catalogue de services)", "serp_dominant": "Pack local + pages de service / annuaires / guides des prix (mixte, ~38 % service)", "mismatch_severity": "MEDIUM", "previous_severity": "MEDIUM-HIGH"},
  "dimensions": {"page_type": 8, "content_depth": 9, "ux_signals": 11, "schema": 13, "media": 11, "authority": 6, "freshness": 7},
  "personas": [
    {"name": "Comparateur de prix", "score": 41, "previous": 28},
    {"name": "Futur e-commerçant", "score": 52, "previous": 30},
    {"name": "École / association", "score": 54, "previous": 37},
    {"name": "Commerçant pressé", "score": 57, "previous": 44},
    {"name": "Recruteur tech", "score": 67, "previous": 63},
    {"name": "Recherche de marque", "score": 78, "previous": 72}
  ],
  "findings": [
    {"severity": "high", "title": "Pas de page de service dédiée à « création site web Ouagadougou »", "evidence": "Une seule URL ; ProfilePage + og:type=profile ; H1 centré sur le nom"},
    {"severity": "high", "title": "Aucun prix ni délai chiffré", "evidence": "4 × « Tarif : Sur devis gratuit » ; FAQ prix et délai sans chiffres alors que Google met en avant zisima et Kolonell"},
    {"severity": "high", "title": "Preuve sociale absente de la page", "evidence": "Section #avis : liens vers la fiche Google seulement, 1 avis, commentaire TÉMOIGNAGES pas rempli"},
    {"severity": "medium", "title": "Aucune étude de cas avec captures", "evidence": "Allo-Gaz et Boutik cités en une ligne, liens GitHub"},
    {"severity": "medium", "title": "Promesse du héros peu visible, écran de chargement", "evidence": "Capture à 1 s : écran de chargement, « AUTHENTIQUE » en gros, « Sites web · boutiques · applications » en petit ; parcours avant les services"},
    {"severity": "low", "title": "dateModified pas mis à jour", "evidence": "JSON-LD 2026-11-24 alors que last-modified = 2026-11-28"},
    {"severity": "low", "title": "Mot décoratif dans le H1", "evidence": "Texte du H1 : « …Ouagadougouauthentique »"}
  ],
  "resolved_since_previous": ["Section Services (4 offres)", "Méthode en 4 étapes", "FAQ (6 questions dont le prix)", "Section avis avec lien vers la fiche Google", "OfferCatalog/Service dans le JSON-LD", "CTA devis WhatsApp dans le menu et 5 emplacements"]
}
```

---

## 8. Limites

- **Résultats Google non relus.** L'analyse reprend ceux du 26/11 (navigateur unique, pas de DataForSEO) : pas de volumes, pas de positions précises. La recherche du 28/11 vient d'un index web général, pas de Google. Elle complète l'analyse (Kolonell, annuaires) mais ne remplace pas les données Google du 26/11.
- **Le site n'apparaît pas encore** dans les résultats, ni sur le mot-clé cible ni sur « authentique dev ». Sa position réelle ne peut pas être mesurée.
- **Expérience utilisateur évaluée sur une seule capture** (desktop, à 1 seconde) et sur le DOM rendu. Pas de capture mobile dans ce passage, pas de mesure Core Web Vitals.
- **Pages concurrentes non ouvertes.** Leur type est déduit des extraits et des URL.
- **Scores par profil qualitatifs**, selon la méthode de l'outil. Les deltas comparent deux estimations, pas des mesures.
- La page a été rendue avec le bac à sable Chromium actif (`sandbox: true`).

Générer un rapport PDF ? Utilise `/seo google report`.
