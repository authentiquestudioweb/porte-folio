# GEO / AI Search Readiness + agent-readiness : https://authentique.is-a.dev/

Date : 28/11/2026. Re-audit après les commits « SEO phase 2 », « Marque : Authentique-dev partout » et « Page d'accueil orientée clients et collaborateurs ».
Sources : fetch brut `render_page.py --mode never` (HTTP 200, `Last-Modified` 28/11/2026 10:58 GMT), rendu Playwright (`homepage-rendered.json`, sandbox Chromium actif), requêtes HTTP sur `/robots.txt`, `/llms.txt`, `/sitemap.xml` et les fichiers well-known, API publique GitHub (2 comptes), enregistrement `is-a-dev/register`.
Audit précédent : 24/11/2026, score **27/100** (`authentique.is-a.dev-audit/findings/geo.md`).

## Score AI Search Readiness : 52/100 (moyen, +25)

| Dimension | Poids | 24/11 | 28/11 | Pondéré |
|---|---|---|---|---|
| Citabilité | 25 % | 30 | 50 | 12,5 |
| Lisibilité structurelle | 20 % | 25 | 65 | 13,0 |
| Contenu multimodal | 15 % | 35 | 40 | 6,0 |
| Autorité et signaux de marque | 20 % | 15 | 30 | 6,0 |
| Accessibilité technique | 20 % | 30 | 75 | 15,0 |
| **Total** | | **27** | **≈ 52** | |

Le site est maintenant **techniquement prêt** pour les IA : contenu statique, entité structurée, robots, sitemap et llms.txt. Il reste trois freins. (1) **Le site n'est pas indexé par Google**, ce qui le rend absent des AI Overviews quoi qu'on fasse sur la page. (2) **L'entité n'a presque pas de corroboration externe** : seulement GitHub et la fiche Maps. (3) Les passages sont encore **courts et génériques** (FAQ « ça dépend », aucun chiffre).

**Agent-readiness : 58/100** (24/11 : environ 20). Détail en section 7.

### Scores par plateforme (estimation)

| Plateforme | 24/11 | 28/11 | Pourquoi |
|---|---|---|---|
| Google AI Overviews / AI Mode | 30 | 20 (plafonné) | Le balisage est bon, mais **la page n'est pas dans l'index Google**. Les AI Overviews ne citent que des pages indexées par Googlebot. Pour « authentique dev », la réponse cite 00auth.dev, Authentik et Français Authentique, faute de document propre à l'entité. Une fois le site indexé, le potentiel est d'environ 55. |
| ChatGPT Search (OAI-SearchBot) | 18 | 45 | Environ 88 % du texte est dans le HTML brut, OAI-SearchBot est autorisé et le H1 est explicite. Freins : aucune mention tierce et une indexation Bing non confirmée (ChatGPT s'appuie en partie sur l'index Bing). |
| Perplexity (PerplexityBot) | 18 | 40 | Le contenu est accessible. Mais Perplexity pondère fortement les sources tierces (LinkedIn, Reddit, annuaires, presse), et il n'y en a aucune. |
| Bing Copilot | 22 | 35 | Le sitemap existe, mais il n'y a ni IndexNow ni Bing Webmaster Tools vérifié. La requête `site:` sur Bing n'a donné aucun résultat exploitable : indexation non confirmée. |
| Claude (Claude-SearchBot) | 18 | 45 | Même vue que ChatGPT : HTML statique complet et bot autorisé. |

## 0. Comparatif avec le 24/11 : corrigé / ouvert / nouveau

| # | Constat du 24/11 | Statut | Détail 28/11 |
|---|---|---|---|
| 1 | 57 % du texte uniquement en JS, H1 et H2 vides | **Corrigé** | HTML brut : environ 1 214 mots, 42 liens. Rendu : environ 1 380 mots. Environ 88 % du texte est donc statique (avant : 43 %). Le H1 contient en `sr-only` « Authentique-dev : Emmanuel Baguemzanre, développeur web à Ouagadougou ». La frise, les projets (avec liens et descriptions courtes) et le footer existent en version `ssr`. |
| 2 | Aucun JSON-LD, Open Graph ni canonical | **Corrigé** | Un `@graph` valide : WebSite, ProfilePage, Person, ProfessionalService, Organization (Allo Gaz), OfferCatalog avec 4 services. `canonical`, Open Graph `profile`, Twitter Card et `meta author` sont présents. |
| 3 | Localisation contradictoire | **Corrigé** | La formule est cohérente partout : « Ouagadougou » pour la personne et le studio (`homeLocation`, `address`), « Bobo-Dioulasso » uniquement pour l'université (`alumniOf.address`). Même formule dans `llms.txt`. |
| 4 | Variantes de nom sur le site | **Corrigé sur le site, ouvert hors site** | Le site dit partout « Authentique-dev ». `alternateName` inclut « Authentique dev », « Authentique », « Authentique Studio ». Hors site : bio GitHub « Fondateur de Authentique studio web », champ entreprise « Authentique studio web », e-mail `authentique.studio.web@`, URL Maps avec le slug `Authentique+studio`. « Allo Gaz » (llms.txt, JSON-LD) et « Allo-Gaz » (site) coexistent toujours. |
| 5 | robots.txt et sitemap en 404 | **Corrigé** | `robots.txt` contient `User-agent: * / Allow: /` et la ligne `Sitemap:`. `sitemap.xml` liste `/` et `/cv/` (lastmod 2026-11-24). |
| 6 | llms.txt, index.md absents | **Partiellement corrigé** | `/llms.txt` présent (200, bien formé). `/llms-full.txt`, `/index.md` et la négociation `Accept: text/markdown` ne fonctionnent pas : 404 pour les deux fichiers, la négociation renvoie du HTML. |
| 7 | Mentions hors site faibles | **Ouvert** | LinkedIn, YouTube, TikTok, Facebook et Reddit ne sont ni présents ni liés. Le GitHub studio a 1 abonné, le compte a été créé le 15/11/2026 et le champ `blog` est vide. Le compte `AUthENTIQUEyeager` n'a ni nom, ni bio, ni lien, et ne figure pas dans `sameAs`, alors que le site lie deux dépôts qu'il héberge. |
| 8 | Passages trop courts, pas de « Qui est… » | **Partiellement corrigé** | L'intro nomme désormais l'entité, mais elle ne fait que 37 mots. Il n'y a toujours pas de bloc autonome de 130 à 170 mots. La FAQ a été ajoutée, mais ses réponses font 17 à 35 mots, restent génériques et n'ont ni chiffre ni nom propre. |
| 9 | Texte découpé lettre par lettre | **Corrigé côté accessibilité** | Les lettres animées sont en `aria-hidden="true"` (320 occurrences), avec un texte `sr-only` ou `aria` en parallèle. Les parseurs naïfs voient encore les doublons (« mon parcours jusqu'ici. mon parcours jusqu'ici . »). |
| N1 | **Nouveau** : site non indexé par Google | Critique | La requête « authentique dev » renvoie d'autres entités. La Search Console est vérifiée (commit 7a252ee), mais l'indexation n'a pas encore eu lieu. |
| N2 | **Nouveau** : questions de la FAQ perdues à l'extraction | Moyen | Les questions sont dans des `<summary>`. L'extraction trafilatura (`extracted_text`) ne garde que les réponses, et aucun JSON-LD `FAQPage` ne relie questions et réponses. Les réponses extraites (« Oui. », « Cela dépend de la taille du projet. ») deviennent orphelines. |
| N3 | **Nouveau** : section « Avis clients » sans avis | Moyen | Elle ne contient que des liens vers la fiche Google, avec un commentaire HTML `TÉMOIGNAGES : ajouter ici…`. Elle n'apporte aucun signal de preuve sociale citable. |
| N4 | **Nouveau** : écarts entre llms.txt et le site | Faible | Voir la section 2. |

## 1. Accès des crawlers IA

`robots.txt` contient `User-agent: *`, `Allow: /` et `Sitemap: https://authentique.is-a.dev/sitemap.xml`. Aucune règle spécifique : tous les bots sont autorisés.

| Crawler | Ce qu'il gouverne | Statut |
|---|---|---|
| Googlebot | Google Search **et** AI Overviews / AI Mode | Autorisé |
| Bingbot | Bing et Copilot (et une partie des sources de ChatGPT) | Autorisé |
| OAI-SearchBot | Citations dans ChatGPT Search | Autorisé |
| Claude-SearchBot | Citations dans la recherche Claude | Autorisé |
| PerplexityBot | Index et citations Perplexity | Autorisé |
| Applebot | Siri, Spotlight, Safari | Autorisé |
| GPTBot | Entraînement OpenAI uniquement (sans effet sur ChatGPT Search) | Autorisé |
| ClaudeBot | Entraînement Anthropic uniquement (sans effet sur la recherche Claude) | Autorisé |
| Google-Extended | Entraînement et grounding Gemini/Vertex (sans effet sur l'inclusion dans Search ou les AI Overviews) | Autorisé |
| Applebot-Extended | Entraînement Apple Intelligence uniquement | Autorisé |
| CCBot, cohere-ai | Entraînement | Autorisé |

Cette configuration est adaptée à un indépendant qui cherche de la notoriété. Il n'y a rien à changer. Le `meta robots` vaut `index, follow, max-image-preview:large`. Les fichiers RSL 1.0 et `/.well-known/ai.txt` sont absents (404), ce qui n'est pas prioritaire ici.

## 2. llms.txt : exactitude par rapport au site

Le format est valide : un H1, un résumé en blockquote et des sections H2 sous forme de listes. Le contenu est **globalement fidèle**. La localisation, le prix IA 2025, l'université et le contact sont identiques au site et au JSON-LD.

Écarts et manques :

| Point | llms.txt | Site / JSON-LD | Action |
|---|---|---|---|
| Liens des projets | Aucun lien | Allo-Gaz (`allo-gaz-bf.vercel.app`), Boutik et bot Telegram (`github.com/AUthENTIQUEyeager/...`), BMW (`bmwmtroisetrente.netlify.app`) | Ajouter les URL |
| Graphie | « Allo Gaz » | « Allo-Gaz » dans le texte visible | Choisir une seule graphie partout |
| Services | 3 services génériques | 4 offres : site vitrine, boutique en ligne avec Mobile Money, application de gestion, automatisations et bots | Reprendre les 4 offres et leurs cibles |
| Cibles | « …et indépendants » | « …et associations » | Harmoniser |
| Liens | Portfolio, CV, GitHub studio | Fiche Google Maps et 2e GitHub présents sur le site | Ajouter la fiche Maps (cid) et `AUthENTIQUEyeager` |
| FAQ, méthode | Absentes | Présentes sur le site | Ajouter une section `## FAQ` (questions + réponses) et `## Méthode` |
| Désambiguïsation | Aucune | n/a | Ajouter une ligne : « À ne pas confondre avec Authentik (logiciel d'authentification), 00auth.dev ou Français Authentique. » |
| Markdown complet | Pas de `## Optional` ni de lien vers une version Markdown | n/a | Ajouter `/index.md` puis le référencer |

## 3. Accessibilité technique (SSR / CSR)

- HTML brut : environ 1 214 mots visibles, 42 liens, 18 images, 1 bloc JSON-LD valide. `is_spa: false`. Le rendu ajoute environ 1 420 caractères (`js_gap`), essentiellement l'animation de la frise et les doublons d'animation. **Aucun contenu important n'est réservé au JS.**
- Le footer statique (« Construisons ensemble » avec WhatsApp, e-mail et GitHub) est **remplacé** au rendu par la version JS. Il n'y a pas de perte pour les bots sans JS, mais le H2 du footer rendu se lit « construisons ensemble. construisons ensemble . ». Sans gravité pour l'arbre d'accessibilité, puisque les lettres sont en `aria-hidden`.
- Un loader `role="status"` « Chargement » est encore le premier élément exposé, à la fois dans le HTML brut et dans le rendu.
- HTTPS + HSTS, CDN Vercel, `lang="fr"`, canonical et en-têtes de sécurité : tout est en place.
- Dates : `ProfilePage.dateModified` vaut 2026-11-24 alors que `Last-Modified` HTTP indique le 28/11. Mettre à jour `dateModified` à chaque déploiement de contenu. Aucune date n'est visible sur la page.

## 4. Citabilité des passages

Le texte a été évalué sur l'extraction trafilatura (`extracted_text`, 784 mots une fois le décor retiré).

| Passage | Mots | Autonome ? | Évaluation |
|---|---|---|---|
| Intro « Je suis Emmanuel Baguemzanre, alias Authentique, fondateur d'Authentique-dev et développeur full stack à Ouagadougou… » | 37 | Oui | **Meilleur passage du site** : il nomme la personne, la marque, le métier, la ville et les cibles. Trop court pour couvrir à lui seul « Qui est Authentique-dev ? » : il manque le prix, l'université, les projets et la stack. |
| Résumé « Fondateur d'Authentique-dev et cofondateur d'Allo Gaz, meilleur ingénieur en IA de mon université en 2025. » | 17 | Non | Fait fort, mais « mon université » n'est pas nommée dans la phrase et aucune source n'est liée. |
| Services (4 cartes) | 15 à 20 chacune | Partiel | Formulation claire et orientée client (« au lieu des cahiers et des fichiers Excel »), avec un projet d'exemple par carte : c'est bien. Mais les H3 (« Site vitrine ») ne sont pas des questions, et il n'y a ni prix, ni délai, ni technologie. |
| FAQ (6 questions) | 17 à 35 par réponse | Faible | Bonne idée et bonnes questions, celles que posent les clients. Les réponses sont **évasives** : « Le prix dépend… », « Cela dépend de la taille du projet ». Un LLM ne cite pas une réponse sans information. La réponse Mobile Money (Orange Money, Moov Money) est la plus citable. |
| Méthode (4 étapes) | 15 à 20 | Moyen | Processus clair, en liste ordonnée `ol`. |
| Projets | 6 à 15 par projet | Faible | Une ligne par projet : pas de problème résolu, de résultat, de chiffre ni de stack. |

**Correctifs de rédaction** (sans toucher au design) :
1. Remplacer ou compléter l'intro par un bloc « Qui est Authentique-dev ? » de 130 à 170 mots, écrit à la 3e personne ou avec le nom répété, juste sous le H1. (La longueur de 130 à 170 mots est une heuristique tierce. Google dit qu'il n'est pas nécessaire de découper le contenu pour l'IA, mais un paragraphe d'identité complet reste le meilleur candidat à la citation.) Exemple :
   > Authentique-dev est l'activité d'Emmanuel Baguemzanre, dit « Authentique », développeur full stack basé à Ouagadougou (Burkina Faso). Authentique-dev crée des sites vitrines, des boutiques en ligne compatibles Orange Money et Moov Money, des applications de gestion et des bots WhatsApp/Telegram pour les commerces, écoles, associations et PME du Burkina Faso. Emmanuel Baguemzanre est cofondateur d'Allo-Gaz, une application de commande et de livraison de gaz, et a développé Boutik, un outil de gestion de boutique. Étudiant en Licence 3 de génie logiciel à l'Université Aube Nouvelle (Bobo-Dioulasso), il a reçu en 2025 le prix du meilleur ingénieur en intelligence artificielle de cette université. Il anime la communauté des Dév-Innovateurs du Burkina. Il travaille en JavaScript, TypeScript, React, Next.js, Node.js, Python et Flutter.
2. Donner des **fourchettes concrètes** dans la FAQ, par exemple : « Un site vitrine coûte en général entre X et Y FCFA et se livre en 1 à 3 semaines. » Ce sont des chiffres à fixer par le propriétaire, pas à inventer.
3. Ajouter un JSON-LD `FAQPage`, ou mettre les questions en `<h3>` dans les `<details>`, pour que l'extraction garde l'association question/réponse. Remarque : depuis 2023, Google n'affiche plus les rich results FAQ pour ce type de site. Le balisage sert ici à la compréhension par les machines, pas à obtenir un affichage enrichi.
4. Ajouter une ligne de source pour le prix IA 2025 : lien vers une publication de l'université, un post LinkedIn ou une photo de la cérémonie.
5. Enrichir 3 projets avec 40 à 60 mots chacun : problème, solution, stack, résultat chiffré.

## 5. Clarté de l'entité et cohérence de la marque

**Sur le site : bonne.** Le H1, le title (« Authentique-dev | Création de sites web à Ouagadougou »), la meta description, `og:site_name`, le footer (« © 2026 Authentique-dev ») et le JSON-LD sont alignés. `Person` est relié à `ProfessionalService` par `founder` et `worksFor`.

Manques du JSON-LD :
- `Person.sameAs` ne contient que `github.com/authentiquestudioweb/`. Il faut y ajouter `github.com/AUthENTIQUEyeager`, puis LinkedIn, YouTube et TikTok une fois créés ou liés.
- `Organization` Allo Gaz n'a pas d'`url` (le site lie `allo-gaz-bf.vercel.app`) et utilise une autre graphie que le texte visible.
- L'`award` n'a pas de source. On peut ajouter `subjectOf` ou un lien visible vers une preuve.
- `alternateName` contient encore « Authentique Studio ». C'est utile pour rattacher l'ancien nom, à conserver tant que l'e-mail et GitHub l'utilisent.
- `description` est absente de `Person`.

**Hors site : faible, c'est le principal frein.**

| Plateforme | Constat 28/11 | Impact |
|---|---|---|
| Google (index) | Site non indexé. AIO pour « authentique dev » : 00auth.dev, Authentik, Français Authentique | Critique |
| Fiche Google Maps (cid 9442761080829310325) | Liée depuis le site et en `sameAs`. L'URL de localisation GitHub garde le slug « Authentique studio ». À vérifier : le nom affiché de la fiche est-il bien « Authentique-dev » ? Y a-t-il des avis ? | Élevé pour Google AIO |
| GitHub `authentiquestudioweb` | **Nom affiché actuel : « Authentique-dev »** (l'API GitHub ne renvoie plus « Authentique-d »). Bio « Développeur Web ,ingénieure prompting IA, Fondateur de Authentique studio web » : ancien nom, coquille « ingénieure », virgule mal placée. Champ entreprise « Authentique studio web ». **Champ `blog` (site web) vide.** Localisation renseignée par une URL Maps au lieu d'une ville. 8 dépôts, 1 abonné, compte créé le 15/11/2026. | À corriger tout de suite (5 min) |
| GitHub `AUthENTIQUEyeager` | 34 dépôts, aucun nom, bio, lien ni localisation. Lié depuis le site (Boutik, bot Telegram) mais pas déclaré comme profil de la même personne. | À corriger (nom « Emmanuel Baguemzanre (Authentique-dev) », bio, lien) |
| is-a.dev | Le registre public `is-a-dev/register` (`domains/authentique.json`) appartient à `authentiquestudioweb`. C'est un petit signal de propriété, déjà en place. | Faible |
| LinkedIn | Absent ou non lié | Élevé (ChatGPT et Perplexity citent beaucoup LinkedIn pour les personnes) |
| YouTube | Absent | Très élevé : corrélation d'environ 0,74 avec les citations IA, le signal le plus fort mesuré |
| Reddit | Absent | Élevé |
| Facebook / TikTok | Non liés | Moyen au Burkina Faso, où Facebook et WhatsApp sont les canaux dominants |
| Wikipedia / Wikidata | Aucune entité. Pas réaliste avant d'avoir des sources tierces (presse, université) | Long terme |
| Annuaires locaux / presse BF | Aucune mention détectée | Élevé pour Perplexity et Google |

Aucun outil DataForSEO n'était disponible : la visibilité ChatGPT et les mentions LLM n'ont pas été mesurées en direct.

**Désambiguïsation.** « Authentique » est un mot courant et « authentique dev » entre en collision avec Authentik (goauthentik.io) et 00auth.dev. Il faut toujours écrire « Authentique-dev » avec « Emmanuel Baguemzanre » et « Ouagadougou » dans la même phrase. C'est déjà le cas dans le H1 et la meta description. Il faut faire de même sur chaque profil externe.

## 6. Contenu multimodal

18 images dans le HTML brut, dont 9 avec `alt=""` (13 au rendu). Les vides sont surtout des icônes décoratives : c'est correct. Les autres éléments : un portrait (OG 731×1300), un drapeau BF avec alt, un modèle 3D BMW externe et une carte. Il n'y a **aucune vidéo**, ni capture de projet avec un alt descriptif, ni `ImageObject` dans le JSON-LD, ni démo des applications. Le point le plus utile serait une courte vidéo de démo d'Allo-Gaz ou de Boutik sur YouTube, intégrée à la page et liée en `sameAs`. Elle servirait à la fois le multimodal et la marque.

## 7. Agent-readiness (58/100)

| Critère | Statut |
|---|---|
| Arbre d'accessibilité | Bon. `main`, sections nommées par `aria-labelledby`, H1 accessible complet (`sr-only`), lettres animées en `aria-hidden`, FAQ en `<details>/<summary>` natifs, étapes en `<ol>`, liens nommés (« Poser ma question sur WhatsApp → », « Lire les avis Google »). À corriger : le `role="status"` « Chargement » est exposé en premier ; le H1 accessible se termine par « …Ouagadougouauthentique » dans l'extraction brute, faute d'espace entre le `sr-only` et la partie `aria-hidden`, sans effet pour les lecteurs d'écran mais visible pour les parseurs. |
| Actions découvrables | Bon. Liens `mailto:` et `wa.me` avec un message prérempli, en HTML statique. Pas de formulaire. Un agent peut contacter le prestataire sans JS. |
| llms.txt | Présent et valide. Écarts mineurs (section 2). |
| Markdown alternatif | Absent : `/index.md` et `/llms-full.txt` en 404, pas de `<link rel="alternate" type="text/markdown">`, pas de négociation `Accept: text/markdown`. |
| Données structurées | Bonnes : Person, ProfessionalService, Offer et ProfilePage. Il manque FAQPage et `contactPoint`. |
| Well-known pour agents | `/.well-known/ai.txt`, `agent.json` et `mcp.json` en 404. Pas nécessaire pour un portfolio. |
| Bruit pour les parseurs | Moyen : doublons d'animation dans le DOM rendu, environ 300 Ko de HTML dont la majorité est du JS inline. |

## 8. Top 5 des actions à plus fort impact

| # | Action | Impact | Effort |
|---|---|---|---|
| 1 | **Faire indexer le site.** Dans Search Console : soumettre `sitemap.xml` et demander l'indexation de `/` et `/cv/`. Faire de même dans Bing Webmaster Tools (import depuis GSC) et activer IndexNow. Obtenir 3 à 5 liens entrants réels : champ site web des deux GitHub, README du profil GitHub, LinkedIn, fiche Google, communauté Dév-Innovateurs. | Débloque Google AIO (0 aujourd'hui) et l'index Bing pour ChatGPT et Copilot | 30 min + délai d'indexation |
| 2 | **Aligner les profils externes.** GitHub `authentiquestudioweb` : bio « Emmanuel Baguemzanre, développeur full stack à Ouagadougou. Fondateur d'Authentique-dev », entreprise « Authentique-dev », localisation « Ouagadougou, Burkina Faso », champ site web `https://authentique.is-a.dev/`. GitHub `AUthENTIQUEyeager` : nom, bio et lien identiques. Fiche Maps : vérifier le nom « Authentique-dev ». Ajouter le 2e GitHub dans `sameAs`. | Corrobore l'entité et fait cesser la confusion avec Authentik et 00auth.dev | 20 min |
| 3 | **Créer LinkedIn et une page Facebook « Authentique-dev »** avec le même texte d'identité, puis les lier dans le footer et `sameAs`. Publier une vidéo de démo (YouTube ou TikTok) d'Allo-Gaz ou de Boutik. | Ce sont les mentions tierces les plus corrélées aux citations (YouTube environ 0,74) | 2 h + travail continu |
| 4 | **Rendre les passages citables.** Bloc « Qui est Authentique-dev ? » de 130 à 170 mots ; FAQ avec fourchettes de prix et de délais réelles ; JSON-LD `FAQPage` ; source du prix IA 2025 ; 40 à 60 mots par projet. Ajouter 2 ou 3 vrais témoignages dans « Avis clients ». | Fournit des réponses extractibles et vérifiables | 2 à 3 h |
| 5 | **Compléter la couche agents.** Créer `/index.md` (version Markdown de la page) et le référencer dans le `<head>` et dans `llms.txt`. Corriger les écarts de `llms.txt` : URL des projets, 4 services, FAQ, fiche Maps, 2e GitHub, ligne de désambiguïsation. Choisir une seule graphie pour Allo-Gaz. Mettre à jour `dateModified`. | Améliore l'extraction par ChatGPT, Claude et Perplexity, et la fiabilité des réponses des agents | 1 h |

## 9. Données structurées pour audit-data.json (catégorie AI Search Readiness)

```json
{
  "category": "AI Search Readiness",
  "score": 52,
  "previous_score": 27,
  "agent_readiness_score": 58,
  "dimensions": {"citability": 50, "structural_readability": 65, "multimodal": 40, "authority_brand": 30, "technical_accessibility": 75},
  "platform_scores": {"google_aio": 20, "chatgpt_search": 45, "perplexity": 40, "bing_copilot": 35, "claude_search": 45},
  "crawler_access": {"robots_txt": "present, User-agent * Allow /, Sitemap declared", "all_ai_bots": "allowed"},
  "llms_txt": "present, well-formed, minor gaps vs site",
  "fixed": ["geo-js-only-content", "geo-no-structured-data", "geo-entity-location-conflict", "geo-no-robots-sitemap", "geo-letter-split-text (a11y)"],
  "partially_fixed": ["geo-no-llmstxt (llms.txt ok, index.md/llms-full.txt missing)", "geo-thin-passages", "geo-brand-name-variants (on-site ok, off-site open)"],
  "findings": [
    {"id": "geo-not-indexed-google", "severity": "critical", "status": "new", "title": "Site non indexé par Google ; AIO « authentique dev » cite 00auth.dev, Authentik, Français Authentique"},
    {"id": "geo-weak-offsite", "severity": "high", "status": "open", "title": "Aucun LinkedIn/YouTube/Facebook/Reddit ; GitHub studio sans lien retour (blog vide), 1 abonné ; AUthENTIQUEyeager sans nom/bio/lien et absent de sameAs"},
    {"id": "geo-offsite-brand-legacy", "severity": "medium", "status": "open", "title": "Bio/entreprise GitHub « Authentique studio web », slug Maps « Authentique+studio », e-mail authentique.studio.web ; nom affiché GitHub désormais « Authentique-dev »"},
    {"id": "geo-faq-evasive", "severity": "medium", "status": "new", "title": "Réponses FAQ génériques (« ça dépend »), sans prix/délai ; questions en <summary> perdues à l'extraction ; pas de FAQPage"},
    {"id": "geo-short-identity-passage", "severity": "medium", "status": "open", "title": "Intro de 37 mots ; pas de bloc d'identité autonome de 130 à 170 mots ; prix IA 2025 sans source"},
    {"id": "geo-no-testimonials", "severity": "medium", "status": "new", "title": "Section Avis clients sans aucun avis (placeholder en commentaire)"},
    {"id": "geo-no-markdown-alt", "severity": "low", "status": "open", "title": "/index.md et /llms-full.txt en 404, pas de rel=alternate text/markdown"},
    {"id": "geo-llmstxt-gaps", "severity": "low", "status": "new", "title": "llms.txt sans URL des projets, 3 services au lieu de 4, sans FAQ, sans fiche Maps ni 2e GitHub, graphie Allo Gaz/Allo-Gaz"},
    {"id": "geo-loader-status-first", "severity": "low", "status": "open", "title": "role=status « Chargement » exposé en premier ; H1 brut collé « Ouagadougouauthentique »"},
    {"id": "geo-no-video", "severity": "low", "status": "open", "title": "Aucune vidéo ni capture de projet décrite"},
    {"id": "geo-datemodified-stale", "severity": "low", "status": "new", "title": "ProfilePage.dateModified 2026-11-24 alors que Last-Modified est le 28/11"}
  ]
}
```
