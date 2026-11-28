# Ré-audit : qualité du contenu, E-E-A-T et SEO on-page de https://authentique.is-a.dev/

Date : 28/11/2026. Sources : `index.html` (HTML statique) et `homepage-rendered.json` (rendu Playwright, `is_spa: false`, bac à sable Chromium actif). Audit précédent : 24/11/2026 (contenu 36, on-page 40).

## Synthèse

| Indicateur | 24/11 | 28/11 | Évolution |
|---|---|---|---|
| **Qualité du contenu** | 36 | **63 / 100** | +27 |
| **SEO on-page** | 40 | **70 / 100** | +30 |
| E-E-A-T (pondéré, modèle interne) | 38 | 50 | +12 |
| Préparation aux citations IA | 22 | 56 | +34 |
| Mots (rendu / HTML brut) | 632 / 278 | 1 386 / 1 214 | x2,2 / x4,4 |
| Lisibilité | bonne | bonne (environ 13,5 mots par phrase) | stable |
| Métadonnées templatées | faible | faible (`site_risk: low`, `templated_ratio: 0.0`, aucune `shared_cta_phrases`) | stable |

La page d'accueil a changé de nature. C'était un CV narratif, c'est maintenant une page de services locale crédible. On y trouve quatre offres décrites en langage client, une méthode en quatre étapes, une FAQ orientée achat, une section dédiée aux collaborateurs, le vouvoiement, des CTA WhatsApp pré-remplies et un JSON-LD complet. 88 % du texte est présent dans le HTML statique, donc lisible par les robots d'IA qui n'exécutent pas le JavaScript. Les principaux freins concernent désormais la preuve et la profondeur : aucun prix, aucun délai chiffré, aucun témoignage affiché, aucune étude de cas, une seule URL commerciale et des distinctions sans justificatif.

---

## 1. Comparaison avec l'audit du 24/11

### Corrigé
| Constat précédent | Sévérité | État |
|---|---|---|
| Aucune section de services, décalage avec la fiche GBP | CRITIQUE | **Corrigé.** Quatre offres (vitrine, boutique, gestion, automatisations) qui correspondent à la catégorie GBP « Concepteur de sites web ». |
| H1 vide dans le HTML statique | CRITIQUE | **Corrigé.** Le H1 statique contient « Authentique-dev : Emmanuel Baguemzanre, développeur web à Ouagadougou » (voir la réserve en 3.2). |
| Title sans ville ni « site web » | HAUTE | **Corrigé.** |
| Contenu mince (environ 200 mots de prose) | HAUTE | **Corrigé.** Environ 1 386 mots, dont environ 780 mots de prose principale extraits par trafilatura. |
| Aucun JSON-LD | HAUTE | **Corrigé.** WebSite, ProfilePage, Person, ProfessionalService avec OfferCatalog, Organization (Allo Gaz), `hasMap` et `sameAs` vers la fiche Maps. |
| Pas de paragraphe d'entité citable | HAUTE | **Corrigé.** « Je suis Emmanuel Baguemzanre, alias Authentique, fondateur d'Authentique-dev et développeur full stack à Ouagadougou… » |
| Vocabulaire commercial local absent | HAUTE | **Largement corrigé.** On trouve maintenant devis, Mobile Money, Orange Money, Moov Money, nom de domaine, hébergement, fiche Google, WhatsApp. |
| Pas de canonical, d'Open Graph ni de favicon | MOYENNE | **Corrigé.** |
| H2 créatifs sans mots-clés | MOYENNE | **Partiellement corrigé.** Nouveaux H2 descriptifs (Mes services, Comment je travaille, Avis clients, Questions fréquentes). Les anciens restent créatifs (voir 3.3). |
| Texte découpé lettre par lettre et gabarits `${rv…}` dans le DOM | MOYENNE / BASSE | **Corrigé.** Les fragments sont en `aria-hidden` avec un doublon `sr-only`, et les gabarits ne figurent plus que dans les `<script>`. |
| Tutoiement | MOYENNE | **Corrigé**, à une exception près : « Écris-moi » dans le pied de page (voir 6). |
| Lien « CV gratuit » dans le menu principal | BASSE | **Corrigé.** Le menu ne contient plus que Services, Projets, Parcours, Collaborer, FAQ et Contact. Le lien CV est passé dans la carte Communauté, ce qui est cohérent. |
| WhatsApp sans message pré-rempli | BASSE | **Corrigé.** Un message pour le devis, un autre pour la collaboration. |
| Alt du portrait et du faux logo | BASSE | **Corrigé.** Le portrait est décrit avec le nom, le métier et la ville. Les photos de passions ont un alt descriptif. |
| Aucun signal de fraîcheur | BASSE | **Partiellement corrigé.** `dateModified` est présent dans le JSON-LD, mais aucune date n'est visible. |
| Marque incohérente | MOYENNE | **Partiellement corrigé.** « Authentique-dev » est utilisé partout dans le texte et les données structurées. Il reste des traces (voir 7). |

### Toujours ouvert
- Aucun prix et aucun délai chiffré (HAUTE).
- Aucun témoignage affiché, aucune preuve sociale sur la page (HAUTE).
- Aucune étude de cas, et deux projets sur quatre renvoient vers un dépôt GitHub (HAUTE).
- Une seule URL commerciale, sans page `/creation-site-web-ouagadougou/` (HAUTE).
- Prix IA 2025 et rôle chez les Dév-Innovateurs sans lien de preuve (MOYENNE).
- Pas de mentions légales ni de politique de confidentialité, alors que GTM est désormais chargé ; e-mail Gmail (MOYENNE).
- Bloc « en chiffres » à profil junior (Projets 4, Prix IA 1, Licence L3) et redondance du prix IA, cité environ 5 fois (BASSE).
- Sous-domaine `is-a.dev` (BASSE, stratégique).

### Nouveau
- Les H2 et H3 du HTML statique sont réécrits au rendu par le JavaScript (MOYENNE, voir 3.3).
- La section « Avis clients » est vide de tout avis, alors que la fiche contient un avis (MOYENNE, voir 5).
- Le H1 utile est uniquement en `sr-only`, et le H1 visible se limite à « authentique » (MOYENNE, voir 3.2).
- L'image Open Graph est un portrait vertical de 731×1300 (BASSE).
- Les réponses de la FAQ sur le prix et le délai ne sont pas citables (« Cela dépend… ») (HAUTE, regroupé avec les prix).

---

## 2. Métadonnées

| Élément | Valeur | Longueur | Verdict |
|---|---|---|---|
| Title | `Authentique-dev \| Création de sites web à Ouagadougou` | 53 car. | Bon : marque, intention commerciale et ville. |
| Meta description | `Authentique-dev, c'est Emmanuel Baguemzanre : développeur full stack à Ouagadougou. Sites web, applications et automatisations au Burkina Faso.` | 143 car. | Correcte, mais commence par la marque déjà présente dans le title, utilise « full stack » (un terme de recruteur) et n'a pas de CTA. |
| og:title / twitter:title | « Authentique-dev : Emmanuel Baguemzanre, développeur web à Ouagadougou » | | OK |
| og:image | portrait.jpg en 731×1300 | | Format vertical : WhatsApp et Facebook le recadrent mal. |

`metadata_template.py` : `templated: false`, aucun drapeau, `site_risk: low`. La page CV (`cv/`) a un title distinct (« CV gratuit en HTML, prêt à publier | Authentique-dev »), il n'y a donc pas de duplication.

- **MOYENNE**, description orientée profil plutôt que bénéfice client. Proposition (158 car., contrôlée sans drapeau de templating) :
  > Site vitrine, boutique en ligne avec Mobile Money ou application de gestion pour votre activité au Burkina Faso. Devis gratuit et réponse rapide sur WhatsApp.

  Le nom « Emmanuel Baguemzanre » reste dans le H1, dans og:title et dans le JSON-LD. Les requêtes sur le nom continuent donc d'être couvertes.
- **BASSE**, créer une image OG de 1200×630 (portrait à gauche, « Création de sites web à Ouagadougou » et la marque à droite).
- **BASSE**, `dateModified` vaut 2026-11-24 alors que la page a été modifiée depuis (Last-Modified du 28/11). Mettez-le à jour à chaque publication.

---

## 3. Hiérarchie des titres

### 3.1 Structure rendue (celle que Google indexe)
```
H1  Authentique-dev : Emmanuel Baguemzanre, développeur web à Ouagadougou  [sr-only] + « authentique » visible
H2  mon parcours jusqu'ici.
    H3  état d'esprit / savoir-faire
H2  du code au studio.             (statique : « Du code au studio : mon histoire »)
H2  Mes services
    H3  Site vitrine / Boutique en ligne / Application de gestion / Automatisations & bots
H2  mes projets.                   (statique : « Mes projets »)
H2  Comment je travaille
    H3  On échange / Devis & maquette / Développement / Mise en ligne
H2  Avis clients
H2  Travaillons ensemble
    H3  Sous-traitance / Mission freelance / Communauté / Mon profil
H2  Questions fréquentes           (6 questions en <summary>, pas de Hn)
H2  construisons ensemble.
```
La structure est logique, avec un seul H1 et des H3 bien imbriqués.

### 3.2 H1
- **MOYENNE** : tout le texte porteur de mots-clés du H1 est en `sr-only`, et le H1 visible se réduit à « authentique ». C'est un schéma d'accessibilité légitime, car le texte masqué décrit fidèlement la page et les informations « Ouagadougou, Burkina Faso » et « Sites web · boutiques · applications » sont visibles juste en dessous. Le risque de pénalité pour texte caché est donc faible. En revanche, Google pondère davantage le texte visible et les utilisateurs ne voient pas de promesse claire. Recommandation : afficher sous le logotype une vraie ligne visible, par exemple « Création de sites web à Ouagadougou », éventuellement dans le H1 lui-même (`authentique` puis un `<span>` visible plus petit).

### 3.3 Réécriture des titres au rendu
- **MOYENNE (nouveau)** : le HTML statique contient « Du code au studio : mon histoire », « Mes projets » et quatre H3 datés (« 2022 : le déclic », « 2024 : l'université », etc.). Au rendu, le JavaScript les remplace par « du code au studio. » et « mes projets. », et les H3 de la frise disparaissent. Les robots sans JavaScript et Google ne voient donc pas les mêmes titres. Gardez les titres descriptifs dans le rendu, avec le style animé en `aria-hidden` et le texte descriptif en `sr-only`, comme pour le H1.
- **BASSE** : « mon parcours jusqu'ici. », « du code au studio. » et « construisons ensemble. » ne contiennent aucun mot-clé. Suggestions : « Mon parcours de développeur web », « Projets réalisés : sites et applications au Burkina Faso », « Demander un devis à Ouagadougou ».
- **BASSE** : les H2 rendus sont doublés (« mon parcours jusqu'ici. mon parcours jusqu'ici . »), à cause d'un `sr-only` et d'une version animée sans `aria-hidden` sur certains titres. Vérifiez que chaque titre n'a qu'une seule version lisible.

---

## 4. Ciblage des mots-clés

| Requête | Présence | Verdict |
|---|---|---|
| création site web Ouagadougou | Title (« Création de sites web à Ouagadougou »), texte « Je crée des sites web… de Ouagadougou », Ouagadougou 9 fois | **Bon** sur l'accueil, mais aucune page dédiée |
| authentique dev | « Authentique-dev » 8 fois, `alternateName: "Authentique dev"` dans le schéma | **Très bon** (requête de marque) |
| développeur web Ouagadougou | H1 (sr-only) et og:title, une seule occurrence dans le corps | Moyen |
| site vitrine / boutique en ligne / Mobile Money | H3 et listes de services | Bon |
| collaborateurs (freelance, sous-traitance, développeur React/Next.js Burkina) | Section « Travaillons ensemble » et stack listée | Correct pour une page d'accueil |

Aucun bourrage de mots-clés : les répétitions de « Burkina » (11) et « Ouagadougou » (9) sur environ 1 400 mots restent naturelles.

- **HAUTE** : il n'existe aucune URL dédiée à « création site web Ouagadougou ». L'accueil doit servir à la fois la marque, la personne, quatre services et les collaborateurs. Une page `/creation-site-web-ouagadougou/` bien ciblée a plus de chances de se classer sur cette requête et ses variantes (« créer un site internet Ouagadougou », « prix site web Burkina »). Plan détaillé en 9.
- **BASSE** : le signal géographique est désormais clair. La FAQ « Travaillez-vous en dehors de Ouagadougou ? » lève l'ambiguïté avec Bobo-Dioulasso. Pour cibler Bobo-Dioulasso, une phrase « J'interviens aussi à Bobo-Dioulasso » suffirait, si c'est vrai.

---

## 5. Contenu, preuve et E-E-A-T

### Couverture
Le minimum pour une page d'accueil (500 mots) est largement dépassé. La couverture du sujet est bonne : quoi, pour qui, comment, combien (sans chiffres), où, et collaboration. L'absence de chiffres est le principal manque.

### Constats
- **HAUTE, prix et délais absents.** Les quatre offres affichent toutes « Tarif : Sur devis gratuit ». La FAQ répond « Le prix dépend… » et « Cela dépend de la taille du projet ». Pour un prospect burkinabè, le prix est la première question, et la FAQ elle-même le confirme. Pour une IA, une réponse « cela dépend » n'est pas citable. Recommandation : afficher des fourchettes, par exemple « Site vitrine : à partir de X FCFA, livré en 2 à 3 semaines », et préciser ce qui est inclus (domaine, hébergement la première année, fiche Google). Même une mention « à partir de » suffit à transformer la FAQ en réponse citable.
- **HAUTE, aucun témoignage affiché.** La section « Avis clients » renvoie seulement vers Google et ne montre aucun avis, alors que la fiche contient un avis 4,0 de Delphine Bognini qui salue le travail réalisé. Une section intitulée « Avis clients » sans aucun avis donne une impression de vide. Recommandations :
  1. Citer l'avis de Delphine Bognini avec son accord (texte exact, prénom et nom, date, note, mention « avis Google » et lien vers la fiche), et si possible l'objet du projet.
  2. Ne **pas** ajouter de `Review` ou d'`AggregateRating` dans le JSON-LD du `ProfessionalService` : les avis publiés par l'entreprise sur sa propre fiche ne sont pas éligibles aux étoiles enrichies, et une note de 4,0 sur un seul avis serait contre-productive.
  3. Récolter 3 à 5 avis supplémentaires (lien direct « Laisser un avis » envoyé par WhatsApp à la livraison) avant de mettre la note en avant.
- **HAUTE, aucune étude de cas.** Les projets ont maintenant une phrase de description (Allo-Gaz : « application de commande et de livraison de gaz au Burkina Faso, dont je suis cofondateur »). C'est un progrès, mais il n'y a ni problème, ni solution, ni capture, ni chiffre. Boutik et le bot Telegram renvoient vers un dépôt GitHub d'un autre compte (`AUthENTIQUEyeager`), qui n'a aucun sens pour un client non technique. Les services citent ces projets en exemple (« Exemple : Boutik »), mais le lien ne mène vers aucune preuve compréhensible.
- **MOYENNE, distinctions sans preuve.** Le prix du « meilleur ingénieur en IA 2025 » est cité environ 5 fois sans aucun lien vers une publication de l'université, une photo ou un article. La même remarque vaut pour les Dév-Innovateurs du Burkina (pas de page, de nombre de membres ni d'événement). Il vaut mieux une seule mention, accompagnée d'une preuve, que cinq mentions sans justificatif.
- **MOYENNE, identité et confiance.** Il n'y a pas de page de mentions légales (nom, statut, RCCM/IFU si la structure est enregistrée), pas de politique de confidentialité alors que GTM est chargé (et probablement GA4), pas d'horaires et l'adresse e-mail est un Gmail. La page `cv/` collecte peut-être aussi des données.
- **BASSE, bloc « en chiffres ».** Le bloc affiche « Projets 4 / Prix IA 1 / Licence L3 », ce qui met en avant un profil étudiant. Remplacez-le par « 4 projets en ligne / Réponse WhatsApp sous 24 h / Devis gratuit » ou par le nombre de clients servis.

### Tableau E-E-A-T (pondération interne, Google ne publie pas de poids)

| Facteur | Poids | 24/11 | 28/11 | Justification |
|---|---|---|---|---|
| Expérience | 20 % | 45 | 55 | Projets réels cités comme exemples dans les services, processus vécu, photos réelles. Il manque le récit d'un projet client. |
| Expertise | 25 % | 40 | 52 | Services décrits concrètement (Mobile Money, domaine, hébergement, CMS), stack détaillée pour les recruteurs, `knowsAbout`. Pas de démonstration approfondie (article, étude technique). |
| Autorité | 25 % | 28 | 35 | Fiche Google liée (`sameAs`, `hasMap`), GitHub. Aucune preuve de distinction, pas de LinkedIn, pas de mention externe, un seul avis. |
| Fiabilité | 30 % | 38 | 55 | Vouvoiement, processus transparent, devis écrit annoncé, téléphone, WhatsApp, e-mail, ville, lien vers les avis. Mais ni prix, ni mentions légales, ni politique de confidentialité, ni avis visible, et une adresse Gmail. |
| **Pondéré** | | **38** | **50** | |

### Contenu généré par IA (QRG du 11/09/2025)
Aucun marqueur d'un contenu IA de faible qualité. Les textes sont spécifiques (Orange Money, Moov Money, « au lieu des cahiers et des fichiers Excel ») et ancrés dans le contexte burkinabè. Il reste quelques formules génériques héritées de l'ancienne version (« des solutions concrètes, du besoin à l'application », « faire grandir les idées », « je crée bien plus que des logiciels »). **BASSE** : remplacez-les par des faits.

---

## 6. CTA et maillage interne

- **Points forts** : une CTA principale « Devis gratuit » dans le hero, une CTA après les services, après la FAQ et dans la section collaboration, toutes avec un message WhatsApp pré-rempli adapté. Le parcours de conversion est clair.
- **BASSE** : le pied de page dit « Écris-moi » alors que le reste du site vouvoie. Remplacez-le par « Écrivez-moi ».
- **BASSE** : deux liens WhatsApp (`https://wa.me/22665189025`, pied de page et hero) n'ont pas de message pré-rempli. Harmonisez-les.
- **BASSE** : ajoutez une promesse de délai de réponse à côté des CTA (« réponse sous 24 h »), un levier de conversion simple.
- **HAUTE (structurel)** : le seul lien interne vers une autre page pointe vers `cv/`. Tous les autres liens sont des ancres (#services, #faq…). Sans pages filles, il n'y a ni maillage ni pages de destination. Chaque carte de service devra pointer vers sa page, et chaque projet vers son étude de cas.
- **BASSE** : la section « Travaillons ensemble » pour les collaborateurs est bien faite : quatre profils, une stack listée et une CTA dédiée. Une page `/collaborer/` ou un lien LinkedIn renforcerait ce public sans diluer l'accueil commercial.

---

## 7. Cohérence de l'entité

- Le nom « Authentique-dev » est unifié sur le site, dans le JSON-LD et sur la fiche GBP. C'est corrigé.
- **BASSE** : il reste des traces de l'ancien nom. Le H2 « du code au studio. », l'e-mail `authentique.studio.web@`, le compte GitHub `authentiquestudioweb` et `alternateName: "Authentique Studio"` dans le schéma sont acceptables tant que la transition dure. Le second compte GitHub `AUthENTIQUEyeager` brouille en revanche l'entité : regroupez les dépôts sur un seul compte, ou ajoutez les deux dans `sameAs`.
- **BASSE** : `sameAs` de la Person ne contient que GitHub. Ajoutez LinkedIn, Facebook et Instagram s'ils existent.

---

## 8. Préparation aux citations IA (56 / 100)

| Critère | État |
|---|---|
| Texte dans le HTML statique | Oui, 1 214 des 1 386 mots (88 %), et `js_gap.significant: false` |
| Paragraphe d'entité autonome | Oui (bio d'introduction) |
| Données structurées d'entité | Oui (Person, ProfessionalService, OfferCatalog, sameAs Maps) |
| FAQ sous forme de questions explicites | Oui (6 `<summary>`) |
| Faits chiffrés citables (prix, délais, nombre de clients) | **Non** |
| Preuves externes (avis, presse, distinctions vérifiables) | **Non** |
| Date de mise à jour visible | Non (`dateModified` seulement) |

- **HAUTE** : sans chiffres, une IA qui répond à « Combien coûte un site web à Ouagadougou ? » ne peut rien citer. Les fourchettes de prix et de délai sont le levier le plus fort.
- **BASSE** : vous pouvez ajouter un `FAQPage` en JSON-LD. Google n'affiche plus ces extraits enrichis que pour les sites gouvernementaux et de santé, mais le balisage reste lisible par les autres moteurs et par les IA. Les réponses doivent correspondre exactement au texte visible.
- **BASSE** : ajoutez une mention « Mis à jour le … » visible dans le pied de page.

---

## 9. Lacunes restantes et plan

1. **Tarifs indicatifs (HAUTE, effort faible).** Ajoutez des fourchettes en FCFA sur les quatre cartes et dans la FAQ, avec ce qui est inclus et le délai type. Ajoutez un `priceSpecification` dans les `Offer` du schéma uniquement si les prix sont affichés.
2. **Témoignages (HAUTE, effort faible).** Citez l'avis de Delphine Bognini avec son accord, récoltez 3 à 5 avis Google, puis affichez 2 ou 3 avis nommés avec le projet concerné.
3. **Page `/creation-site-web-ouagadougou/` (HAUTE, effort moyen, de 1 000 à 1 200 mots).** Elle comprend un H1 « Création de site web à Ouagadougou » et des H2 : Pour qui, Ce qui est inclus, Tarifs et formules, Délais, Exemples de réalisations, Questions fréquentes, Demander un devis. Le contenu doit être distinct de l'accueil, pas copié. Il faut aussi un lien depuis la carte « Site vitrine », le menu et le pied de page, un `Service` en JSON-LD sur la page et une entrée dans le sitemap.
4. **Études de cas `/realisations/allo-gaz/` en priorité, puis Boutik et le bot (HAUTE, de 500 à 800 mots chacune).** Chaque étude présente le contexte, le problème, la solution, des captures, des chiffres réels (commandes, utilisateurs, quartiers), la stack, le rôle d'Emmanuel et une CTA. Elle remplace le lien GitHub dans les cartes.
5. **Preuves d'autorité (MOYENNE).** Publiez une photo ou un lien vers la distinction IA 2025, et une page ou un lien vers les Dév-Innovateurs du Burkina. Une page `/a-propos/` peut regrouper ces éléments.
6. **Mentions légales et politique de confidentialité (MOYENNE, effort faible).** Elles deviennent nécessaires depuis l'ajout de GTM. Ajoutez des liens dans le pied de page.
7. **Blog ou guides (MOYENNE, fraîcheur et longue traîne).** Par exemple « Combien coûte un site web au Burkina Faso en 2026 ? », « Accepter Orange Money et Moov Money sur son site », « Créer sa fiche Google Business à Ouagadougou ». Visez un article par mois, chacun avec un lien vers la page de service.
8. **Corrections rapides (BASSE).** « Écrivez-moi », image OG en 1200×630, nouvelle meta description, titres descriptifs conservés au rendu, ligne visible sous le H1, mise à jour de `dateModified`.

---

## 10. Récapitulatif par sévérité

| Sévérité | Constat | Statut |
|---|---|---|
| HAUTE | Aucun prix ni délai chiffré, FAQ non citable sur ces points | Ouvert |
| HAUTE | Section « Avis clients » sans aucun avis affiché | Ouvert (amélioré) |
| HAUTE | Aucune étude de cas, projets renvoyant vers GitHub | Ouvert (amélioré) |
| HAUTE | Pas de page dédiée « création site web Ouagadougou », une seule page commerciale | Ouvert |
| MOYENNE | Titres statiques réécrits au rendu, H3 de la frise perdus | Nouveau |
| MOYENNE | H1 porteur de mots-clés uniquement en sr-only | Nouveau |
| MOYENNE | Meta description orientée profil, sans CTA | Ouvert (amélioré) |
| MOYENNE | Distinctions sans preuve, prix IA répété | Ouvert |
| MOYENNE | Pas de mentions légales ni de politique de confidentialité (GTM actif), e-mail Gmail | Ouvert |
| BASSE | H2 créatifs restants et titres doublés | Ouvert (amélioré) |
| BASSE | « Écris-moi » dans le pied de page, deux liens WhatsApp sans message | Nouveau / résiduel |
| BASSE | Image OG verticale de 731×1300 | Nouveau |
| BASSE | Bloc « en chiffres » à profil junior | Ouvert |
| BASSE | Traces de l'ancien nom et second compte GitHub | Ouvert (amélioré) |
| BASSE | Pas de date de mise à jour visible, `dateModified` périmé | Ouvert (amélioré) |
| BASSE | Sous-domaine `is-a.dev` | Ouvert (stratégique) |

## 11. Scores finaux

- **Qualité du contenu : 63 / 100** (36 auparavant). Le contenu est désormais utile, spécifique au marché burkinabè, rédigé au vouvoiement et bien structuré. Il manque des preuves (avis, études de cas, distinctions vérifiables) et des chiffres (prix, délais).
- **SEO on-page : 70 / 100** (40 auparavant). Title, canonical, Open Graph, JSON-LD complet, H1 statique et H2 descriptifs pour les nouvelles sections : tout cela est en place. Les pertes viennent de l'architecture à page unique (aucune page de destination dédiée ni maillage), du H1 visible réduit à « authentique », de la réécriture des titres au rendu et d'une meta description perfectible.

Projection : en appliquant les points 1 à 4 de la section 9, les deux scores devraient atteindre environ 78 à 82.

---

## Données structurées pour audit-data.json (catégorie Content Quality)

```json
{
  "category": "Content Quality",
  "audit_date": "2026-11-28",
  "previous": {"content_quality": 36, "onpage_seo": 40},
  "scores": {"content_quality": 63, "onpage_seo": 70, "eeat": {"experience": 55, "expertise": 52, "authoritativeness": 35, "trustworthiness": 55, "weighted": 50}, "ai_citation_readiness": 56},
  "metadata_template": {"site_risk": "low", "templated_ratio": 0.0, "shared_cta_phrases": {}},
  "word_count": {"rendered_total": 1386, "raw_html": 1214, "extracted_main": 781, "minimum_homepage": 500},
  "findings": [
    {"id": "no-pricing-or-timelines", "severity": "high", "status": "open", "title": "Aucun prix ni délai chiffré ; FAQ non citable"},
    {"id": "reviews-section-empty", "severity": "high", "status": "open-improved", "title": "Section Avis clients sans avis affiché (1 avis GBP 4,0 disponible)"},
    {"id": "no-case-studies", "severity": "high", "status": "open-improved", "title": "Aucune étude de cas ; projets liés à GitHub"},
    {"id": "no-dedicated-service-page", "severity": "high", "status": "open", "title": "Pas de /creation-site-web-ouagadougou/ ; une seule page commerciale"},
    {"id": "headings-rewritten-on-render", "severity": "medium", "status": "new", "title": "H2/H3 statiques réécrits par le JS au rendu"},
    {"id": "h1-keywords-sr-only", "severity": "medium", "status": "new", "title": "H1 utile uniquement en sr-only ; visible = authentique"},
    {"id": "meta-description-profile-oriented", "severity": "medium", "status": "open-improved", "title": "Description orientée profil, sans CTA"},
    {"id": "awards-without-proof", "severity": "medium", "status": "open", "title": "Prix IA 2025 et club sans preuve ; répétitions"},
    {"id": "no-legal-privacy", "severity": "medium", "status": "open", "title": "Pas de mentions légales ni de politique de confidentialité (GTM actif) ; e-mail Gmail"},
    {"id": "creative-h2-duplicated", "severity": "low", "status": "open-improved", "title": "H2 créatifs restants, texte de titre doublé"},
    {"id": "tutoiement-footer", "severity": "low", "status": "new", "title": "« Écris-moi » dans le pied de page ; 2 liens WhatsApp sans message"},
    {"id": "og-image-portrait", "severity": "low", "status": "new", "title": "Image OG verticale 731x1300"},
    {"id": "junior-stats-block", "severity": "low", "status": "open", "title": "Bloc en chiffres orienté profil étudiant"},
    {"id": "brand-residuals", "severity": "low", "status": "open-improved", "title": "Traces Authentique Studio ; second compte GitHub"},
    {"id": "freshness", "severity": "low", "status": "open-improved", "title": "Pas de date visible ; dateModified périmé"},
    {"id": "free-subdomain", "severity": "low", "status": "open", "title": "Sous-domaine is-a.dev"}
  ],
  "fixed": ["no-services-content", "h1-js-only-no-keywords", "title-missing-local-intent", "thin-content", "no-structured-data", "missing-canonical-og-favicon", "split-text-dom-noise", "tone-b2b-mismatch", "cv-in-main-nav", "whatsapp-no-prefill", "image-alt-quality", "geo-signal-confusion"]
}
```
