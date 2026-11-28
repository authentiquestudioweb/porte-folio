# Audit SEO local (ré-audit) : Authentique-dev (authentique.is-a.dev)

Date : 2026-11-28. Audit précédent : 2026-11-24 (23/100). Source du site : index.html (lecture seule). Données GBP : panneau Maps public fourni par le propriétaire, non revérifié en direct. Le rendu navigateur n'a pas été relancé ; l'analyse repose sur le code source.

## Score SEO local : 41 / 100 (précédent : 23, soit +18)

| Dimension | Poids | Avant | Maintenant | Commentaire |
|---|---|---|---|---|
| Signaux GBP | 25 | 9 | 12 | Nom aligné (Authentique-dev), catégorie "Concepteur de sites Web", téléphone, site, 8 photos, description, horaires. Mais adresse "265 24 57, Bobo-Dioulasso" et pin Bobo toujours présents, et profil toujours en mode adresse visible. |
| Avis et réputation | 20 | 4 | 5 | 1 seul avis (4,0), récent (il y a 4 jours : bon signe de démarrage). Section avis sur le site avec liens vers le GBP. Très loin des concurrents (4,8/29, 5,0/5). |
| SEO local on-page | 20 | 4 | 10 | Title et meta avec "Création de sites web à Ouagadougou", section Services, FAQ, pied de page "Authentique-dev, Ouagadougou, Burkina Faso", numéro en texte. Toujours une page unique, pas de page service dédiée, pas de page ville. |
| NAP et citations | 15 | 3 | 6 | Nom et téléphone cohérents. Ville toujours en conflit (site Ouaga, GBP Bobo). Aucune citation confirmée. |
| Schéma local | 10 | 0 | 6 | ProfessionalService valide avec areaServed, hasOfferCatalog, hasMap, sameAs. Manque : @id de ressource liée à une adresse GBP cohérente, aggregateRating (volontairement absent, correct), sameAs sociaux, openingHoursSpecification. |
| Liens et autorité locale | 10 | 3 | 2 | Inchangé. Sous-domaine is-a.dev, aucun lien local entrant confirmé. (Note ajustée : base trop généreuse la première fois.) |
| Total | 100 | 23 | 41 | |

Rappel : la proximité pèse environ 55 % de la variance du classement local (Search Atlas), hors de notre contrôle. Avec un pin à Bobo-Dioulasso, le profil est désavantagé sur "création site web Ouagadougou" tant que le conflit n'est pas réglé.

## 1. Comparaison avec l'audit précédent

### Corrigé
| Point | Preuve |
|---|---|
| Nom de marque en 4 variantes | "Authentique-dev" partout : title, og:site_name, hero, pied de page, schéma `name` ; les anciennes formes sont en `alternateName` (bon usage). GBP identique. |
| Aucun JSON-LD local | `ProfessionalService` présent (@id #studio) avec téléphone, e-mail, adresse (addressLocality Ouagadougou, BF), areaServed Ouagadougou + Burkina Faso, hasOfferCatalog (4 services), hasMap, sameAs GBP + GitHub. |
| Title / meta sans service ni ville cohérente | Title : "Authentique-dev \| Création de sites web à Ouagadougou". geo.placename et geo.region BF-KAD cohérents. |
| Pas de contenu de services | Section Services (site vitrine, boutique, application de gestion, automatisations), tarif "sur devis gratuit", méthode en 4 étapes, FAQ. |
| Aucun lien site vers GBP | Liens "Lire les avis Google" et "Laisser un avis" vers le cid Maps, plus hasMap et sameAs. |
| Bloc NAP texte | Pied de page "Authentique-dev, Ouagadougou, Burkina Faso" et "WhatsApp : +226 65 18 90 25". |
| Description GBP contradictoire | La description dit maintenant agence basée à Ouagadougou (cohérente avec le site). |
| Anomalie "4,33 avis" | Plus signalée. Panneau actuel : 4,0 avec 1 avis. |
| Photos GBP | 8 photos (avant : non confirmé). |

### Toujours ouvert
| Point | Gravité |
|---|---|
| Adresse GBP "265 24 57, Bobo-Dioulasso", plus code 5M7V+XW (pin Bobo) : contredit le site et la description. | Critique |
| GBP affiche une adresse : pas configuré en SAB (zone de service), alors que le site n'a ni adresse ni local public. | Critique |
| Aucune page de service ni page ville dédiée (facteur n°1 du SEO local organique). | Haute |
| 1 seul avis ; vélocité faible face à 29, 5 et 2 avis chez les concurrents. | Haute |
| Citations : aucune fiche confirmée (Bing Places, Apple, Facebook, LinkedIn, annuaires locaux). | Haute |
| Domaine is-a.dev et e-mail Gmail (peu de signal de marque). | Moyenne |
| Services, posts, produits, Q&R GBP : non confirmés. | Haute |

### Nouveau
| Point | Détail |
|---|---|
| Personne vs agence | Le site parle à la première personne ("mes projets", "mes clients") et la description GBP dit "agence". Le schéma désigne Emmanuel comme fondateur, ce qui est cohérent, mais le ton devrait être uniforme (studio ou freelance). |
| Schéma Person : CollegeOrUniversity à Bobo-Dioulasso | Légitime (parcours), mais renforce l'ambiguïté géographique si Google lit "Bobo" dans l'entité. Garder, mais ajouter explicitement "basé à Ouagadougou" dans le texte d'accueil. |
| Organisation "Allo Gaz" dans le même graphe | Sans impact local négatif, mais sans adresse ni URL ; ajouter url/sameAs ou la retirer pour ne pas diluer l'entité. |
| Avis 4,0 pour 1 avis | Le texte de l'avis loue la qualité, mais la note est 4,0 (le précédent était 5,0). Répondre publiquement et demander les prochains avis rapidement pour lisser la moyenne. |
| Section avis sans témoignages | Renvoie vers Google sans citer d'avis. Ajouter un extrait réel (nom, projet) avec autorisation du client. Ne pas ajouter aggregateRating tant qu'il y a 1 avis. |
| GBP : "ouvert jusqu'à 22:00" | À confirmer ; sinon corriger (horaires faux = risque de suggestions de modification). |
| Concurrence mesurée | Web Sahel (5,0/5), BAKO & N'DO (4,8/29), Dream Tech Burkina (5,0/2) : le seuil d'entrée dans le pack est bas (2 à 5 avis), donc accessible si la ville du GBP est alignée. |

## 2. Type d'entreprise et vertical
- Type : entreprise de service (SAB) : aucun lieu public, contact par WhatsApp et e-mail, pas d'embed Maps, zone de service Burkina Faso.
- Vertical : services professionnels / développement web. Sous-type schema.org : `ProfessionalService` (correct). Autres sous-types spécifiques inutiles.

## 3. Tableau NAP mis à jour

| Élément | Site (visible) | Schéma JSON-LD | Meta | GBP | Verdict |
|---|---|---|---|---|---|
| Nom | Authentique-dev | Authentique-dev (+alternateName) | og:site_name Authentique-dev | Authentique-dev | Cohérent |
| Adresse | Aucune (SAB) | addressLocality Ouagadougou, BF (sans rue) | geo.placename Ouagadougou | "265 24 57, Bobo-Dioulasso", pin 5M7V+XW | Conflit critique |
| Ville / zone | Ouagadougou, Burkina Faso | areaServed Ouagadougou + Burkina Faso | BF-KAD / Ouagadougou | Bobo-Dioulasso (pin), description : Ouagadougou | Conflit (GBP contre tout le reste) |
| Téléphone | +226 65 18 90 25 | +22665189025 | n/a | 65 18 90 25 | Cohérent (même numéro ; format local à passer en +226 dans le GBP) |
| E-mail | authentique.studio.web@gmail.com | idem | n/a | n/a | Cohérent, mais Gmail |
| Site | https://authentique.is-a.dev/ | idem | canonical idem | authentique.is-a.dev | Cohérent |
| Horaires | Aucun | Aucun | n/a | Ouvert jusqu'à 22:00 | Aucune source de vérité côté site |
| Coordonnées geo | Aucune | Aucune | Pas de geo.position | Pin Bobo | OK (ne pas exposer de geo SAB) |

Note : Ouagadougou et Bobo-Dioulasso sont à environ 350 km. Il faut trancher selon la résidence réelle, pas selon le mot-clé (règle Google : ne pas annoncer une ville où l'on ne travaille pas).

## 4. Schéma : validation
- Sous-type correct : ProfessionalService. Propriétés requises (name, address) présentes. Recommandées présentes : telephone, url, email, logo, image, description, areaServed, hasMap, sameAs.
- Absentes : `openingHoursSpecification` (ajouter seulement si les horaires sont réels), `geo` (volontairement absent pour un SAB : correct), `aggregateRating` (à ne pas ajouter avec 1 avis), `priceRange` (facultatif).
- À améliorer : ajouter dans `sameAs` les profils sociaux réels (Facebook, LinkedIn, TikTok, Bing Places) ; ajouter `areaServed` Bobo-Dioulasso seulement si GBP et site l'annoncent aussi ; retirer ou compléter le nœud "Allo Gaz".
- Le cid Maps (9442761080829310325) est cohérent entre hasMap, sameAs et les liens de la page.

## 5. Checklist exacte du tableau de bord GBP (ordre d'exécution)

Décision préalable : quelle est la vraie ville de travail ? Si c'est Ouagadougou (hypothèse du site), suivre ce qui suit. Si c'est Bobo, inverser : mettre le site en "basé à Bobo-Dioulasso" (title, meta, schéma, pied de page) et laisser le GBP à Bobo.

A. Jour 1 (critique)
1. Profil > Modifier le profil > Zone d'activité (ou Infos > Adresse) : retirer l'adresse "265 24 57, Bobo-Dioulasso". Dans la section Lieu, choisir "Je ne sers pas mes clients à cette adresse" / masquer l'adresse pour devenir une entreprise à zone de service. Si Google demande une adresse de validation, utiliser l'adresse réelle (domicile ou bureau) ; elle restera privée.
2. Zones de service : ajouter Ouagadougou, puis Burkina Faso (et Bobo-Dioulasso si le propriétaire y intervient réellement). Maximum 20 zones ; rester réaliste.
3. Vérifier que le pin disparaît de la carte (délai de quelques heures à quelques jours). Si le plus code 5M7V+XW persiste, soumettre une demande de modification et signaler l'écart.
4. Téléphone : saisir +226 65 18 90 25 (format du site). Confirmer que le numéro est joignable en appel normal.
5. Horaires : corriger selon la réalité (ex. lundi-samedi). Confirmer ou supprimer "ouvert jusqu'à 22:00". Ajouter les jours fériés.
6. Nom : laisser exactement "Authentique-dev" (sans ville ni mot-clé).

B. Jours 2 à 7
7. Catégories secondaires (selon disponibilité) : Développeur de logiciels, Agence de marketing Internet, Fournisseur de services d'hébergement Web (seulement si proposé). Garder "Concepteur de sites Web" en principale (facteur n°1).
8. Services (Infos > Services) : Création de site vitrine, Création de boutique en ligne, Application de gestion sur mesure, Automatisations et bots WhatsApp/Telegram, Refonte de site, Maintenance. Ajouter pour chacun une description de 1 à 2 phrases et "sur devis" ou un prix "à partir de" en FCFA.
9. Description (750 caractères max) : conserver la mention de Ouagadougou ; ajouter services, clients types (entreprises, écoles, commerces, indépendants), "intervient dans tout le Burkina Faso". Sans lien, sans promotion, sans majuscules.
10. Photos : passer de 8 à 20 en 30 jours : logo, couverture, captures de projets réels (Allo-Gaz, Boutik), portrait, espace de travail. Pas de visuels de banque d'images. 1 à 2 ajouts par semaine.
11. Bouton / lien de prise de rendez-vous : https://wa.me/22665189025. Lien site avec ?utm_source=gbp&utm_medium=profil.
12. Q&R : poser et répondre à 5 questions (prix, délai, paiement Orange Money / Moov Money, zones, langues).
13. Attributs : services à distance, langues (français), rendez-vous en ligne si disponibles.
14. Liens de profil : GitHub, TikTok, Facebook, LinkedIn (si existants).

C. Récurrent
15. Publications : 1 par semaine (livraison de projet, conseil, offre) avec bouton WhatsApp. Premier post cette semaine.
16. Demande d'avis (voir plan) : lien court via "Demander des avis", envoyé par WhatsApp après chaque livraison.
17. Répondre au premier avis (Delphine Bognini) sous 48 h : remercier, citer le projet, sans mots-clés.
18. Performances : suivre mensuellement appels, clics site, messages, requêtes.

## 6. Avis
- Snapshot : 4,0 / 1 avis, il y a 4 jours, réponse du propriétaire non confirmée. Vélocité : 1 avis en 4 jours (départ correct, mais volume insuffisant).
- Objectif : 5 avis en 30 jours, 10 en 90 jours, puis 1 à 4 par mois. Dépasser Dream Tech (2) en 3 semaines, rattraper BAKO & N'DO (29) est un objectif long.
- Méthode : message WhatsApp personnalisé avec lien court envoyé à chaque client réel (y compris anciens clients : Allo-Gaz, Boutik, écoles, commerces). Pas d'achat, pas d'échange, pas de filtrage.
- Site : afficher des extraits d'avis réels avec nom et projet ; ne pas baliser aggregateRating avant au moins 5 à 10 avis vérifiables.

## 7. Citations (non vérifiées ; à contrôler à la main)
Principe : même nom Authentique-dev, même téléphone +226 65 18 90 25, même ville, même URL partout.
Priorité haute (semaines 1 à 2) : Bing Places (import GBP), Apple Business Connect, Facebook Page (catégorie conception de sites web, bouton WhatsApp), LinkedIn Company Page, WhatsApp Business (catalogue, horaires, ville), TikTok/Instagram (bio avec site).
Priorité moyenne (semaines 3 à 4) : Goafrica et annuaires d'entreprises du Burkina, annuaires de la communauté tech burkinabè (Dév-Innovateurs du Burkina, incubateurs), Clutch / Sortlist / Malt / Upwork pour la visibilité internationale, GitHub (organisation avec lien vers le site).
Faible priorité : Yelp et BBB (peu pertinents au Burkina Faso).
Pas de création massive de fiches faibles.

## 8. Mots-clés locaux
| Priorité | Mot-clé | Support |
|---|---|---|
| 1 | création site web Ouagadougou | Page dédiée /creation-site-web-ouagadougou/ |
| 1 | développeur web Ouagadougou / Burkina Faso | Accueil |
| 2 | site e-commerce Burkina, boutique en ligne Burkina | Page service |
| 2 | application de gestion boutique Burkina | Page service (Boutik en étude de cas) |
| 3 | prix création site web Burkina FCFA | Section tarifs ou article |
| 3 | bot WhatsApp / automatisation Burkina | Page service |
Si la ville réelle est Bobo, remplacer la cible n°1 par Bobo-Dioulasso (concurrence plus faible).

## 9. Plan local à 30 jours

Semaine 1 (critique)
- J1 : décision de ville réelle ; retirer l'adresse "265 24 57" du GBP ; passer en zone de service (Ouagadougou + Burkina Faso) ; corriger horaires et téléphone.
- J2 : répondre à l'avis de Delphine ; réécrire la description ; ajouter catégories secondaires.
- J3 à J5 : saisir les 6 services avec descriptions ; ajouter 8 à 12 photos ; poser 5 Q&R ; bouton WhatsApp ; premier post.
- J6 à J7 : envoyer la demande d'avis à 8 à 10 clients existants.

Semaine 2
- Créer Bing Places (import), Apple Business Connect, Facebook Page, LinkedIn Company Page, WhatsApp Business, même NAP.
- Site : ajouter un extrait d'avis réel ; compléter sameAs du schéma avec les nouveaux profils.
- 2e post GBP ; relancer les demandes d'avis (objectif cumulé : 3 avis).

Semaine 3
- Site : créer la page /creation-site-web-ouagadougou/ (contenu unique : processus, tarifs indicatifs en FCFA, 2 études de cas Allo-Gaz et Boutik, FAQ locale, bouton WhatsApp), puis une page /creation-boutique-en-ligne-burkina/. Les lier depuis l'accueil et le GBP.
- Inscrire dans 3 annuaires locaux / tech burkinabè ; contacter la communauté Dév-Innovateurs pour un lien.
- 3e post ; ajouter 5 photos ; objectif 4 avis.

Semaine 4
- Revue des performances GBP (appels, clics, requêtes) et de la Search Console (requêtes avec "Ouagadougou").
- Vérifier que le pin Bobo a disparu et que le pack local de "création site web Ouagadougou" affiche le profil.
- Décider du domaine propre (.com / .bf) et e-mail pro ; préparer la redirection 301.
- 4e post ; objectif 5 avis cumulés ; publier un second extrait d'avis sur le site.

## 10. Top 10 actions priorisées
| # | Priorité | Action |
|---|---|---|
| 1 | Critique | Retirer l'adresse "265 24 57, Bobo-Dioulasso" et le pin du GBP ; passer en zone de service. |
| 2 | Critique | Confirmer la ville réelle et aligner GBP, site, schéma (aujourd'hui GBP = Bobo, tout le reste = Ouagadougou). |
| 3 | Haute | Campagne d'avis : 5 avis en 30 jours ; répondre à l'avis existant. |
| 4 | Haute | Créer la page service /creation-site-web-ouagadougou/ avec contenu unique. |
| 5 | Haute | Compléter le GBP : services, catégories secondaires, Q&R, 20 photos, posts hebdomadaires. |
| 6 | Haute | Bing Places, Apple Business Connect, Facebook, LinkedIn, WhatsApp Business avec NAP identique. |
| 7 | Moyenne | Corriger horaires GBP (22:00 à confirmer) et ajouter openingHoursSpecification si réels. |
| 8 | Moyenne | Compléter sameAs du schéma ; nettoyer le nœud "Allo Gaz" ; harmoniser le ton studio / freelance. |
| 9 | Moyenne | Ajouter des extraits d'avis réels sur le site (sans aggregateRating avant 5 à 10 avis). |
| 10 | Basse | Domaine propre et e-mail pro, avec redirection 301. |

## 11. Limites
- Les données GBP viennent du panneau public lu par le propriétaire ; le tableau de bord réel (statut de vérification, suggestions de modification, doublons, performances) n'a pas été consulté.
- Aucun outil payant (DataForSEO, Whitespark, BrightLocal) : pas de position en pack local mesurée, pas d'audit de citations, pas d'historique de vélocité d'avis, pas de volumes de recherche. Les concurrents du pack proviennent de la capture fournie.
- L'existence des annuaires burkinabè cités n'est pas vérifiée.
- Les pages n'ont pas été rendues dans un navigateur ; aucune alerte de bac à sable à signaler.
- Le score est une estimation qualitative selon la grille Whitespark/Search Atlas, avec une marge d'incertitude d'environ 5 points.
