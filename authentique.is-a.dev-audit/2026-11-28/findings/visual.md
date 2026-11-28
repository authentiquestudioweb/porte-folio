# Audit visuel / mobile / images (re-audit) : authentique.is-a.dev, 2026-11-28

Captures dans `screenshots/` : `desktop-atf.png`, `desktop-atf-1s.png`, `mobile-atf.png`, `mobile-atf-1s.png`, puis `desktop-` et `mobile-` + `services`, `methode`, `avis`, `collaborer`, `faq`.
Mesures faites avec Chromium 1920x1080 et 375x812 (DPR 2), après un scroll complet pour déclencher les animations.

## Verdict
- Score Images : 82/100 (avant : 67)
- Note UX : 8,2/10 (avant : 7,5)

## Test des 3 secondes (above-the-fold)
- Mobile : le nom « AUTHENTIQUE » est suivi de « Ouagadougou, Burkina Faso », « Sites web · boutiques · applications » et « Fondateur · Authentique-dev ». Le bouton « DEVIS WHATSAPP → » (327x56) est visible sans scroll. On comprend en moins de 3 s : qui, où, quoi, et comment demander un devis. C'est net mieux qu'avant.
- Desktop : même message à gauche, panneau Contact (WhatsApp +226 65 18 90 25, Ouagadougou) à droite, « [ DEVIS GRATUIT → ] » en haut à droite, « DEVIS WHATSAPP » en bas au centre. Clair.
- Le H1 réel est « AUTHENTIQUE-DEV : EMMANUEL BAGUEMZANRE, DÉVELOPPEUR WEB À OUAGADOUGOU ». Il est masqué visuellement et seul « AUTHENTIQUE » apparaît. Bon pour le SEO, mais le gros mot affiché ne dit pas le métier : c'est la ligne « Sites web · boutiques · applications » (en 16-18 px) qui porte l'offre. Mettre cette ligne un cran plus grand ou en gras renforcerait le message.
- Le loader/fondu d'entrée reste présent : à 1 s la capture est encore incomplète (voir `*-atf-1s.png`).

## Problèmes de mise en page
Ouverts (déjà vus) :
1. Desktop : la nav (« PROJETS », « PARCOURS », « COLLABORER », « FAQ ») passe sur les cheveux de la photo, zone x 680-1240, y 20-50. Lisibilité faible. Il y a maintenant plus de liens, donc plus de chevauchement.
2. Desktop : « COLLABORER / AGENCES · STARTUPS · DEVS » en bas à gauche est coupé par la photo (« DEV » rogné, x~300, y~1046). Les libellés « GITHUB » (x~1600, y~1044) chevauchent la veste.
3. Desktop : « WHATSAPP » et le numéro sont collés (interligne serré) dans le panneau Contact.
4. Mobile : la ligne « Sites web · boutiques · applications » (2 lignes à interligne très serré) et « Fondateur · Authentique-dev » passent sur les cheveux de la photo ; « APPLICATIONS » touche presque le haut de la tête. Lisible mais surchargé (y~230-280 CSS px).
5. Sous-titre « EMMANUEL BAGUEMZANRE » en gris clair sur fond clair : contraste faible (~3:1 estimé).

Corrigés :
- Alt des photos `about/*`, ancien problème d'alt vide : corrigé (voir Images).
- Aucun scroll horizontal : scrollWidth = largeur de fenêtre (375/375 et 1920/1920).

Nouveaux :
6. Section #avis : c'est un titre, un grand symbole étoile noir (64 px) avec le libellé « AVIS GOOGLE » et deux boutons, mais aucun avis réel ni note affichés. Visuellement la section est vide à droite (desktop) et ne rassure pas. À remplacer par 2-3 citations ou la note, ou à la fusionner avec #collaborer tant qu'il n'y a pas d'avis. L'étoile noire massive est aussi décalée par rapport au titre (alignée plus bas que le H2).
7. Boutons desktop « DEMANDER UN DEVIS GRATUIT » / « VOIR MES RÉALISATIONS » / « LAISSER UN AVIS » : le coin découpé est cohérent avec le design, mais le bouton contour montre un coin ouvert qui paraît cassé (trait coupé en haut à droite). Cosmétique.
8. #services desktop : les 4 cartes ont des hauteurs de contenu différentes, le pied « TARIF · SUR DEVIS GRATUIT » n'est donc pas aligné d'une carte à l'autre (y 681, 703, 752, 686). Mettre la carte en flex avec `margin-top:auto` sur le pied.
9. Les puces des listes (tiret) sont en cyan sur certaines lignes et en gris sur d'autres dans une même liste (#services) : incohérence probable d'animation de révélation, à vérifier.

## Cohérence avec le design existant
Les nouvelles sections reprennent bien le langage visuel : titres Oswald en capitales avec point cyan, cartes à coin coupé, alternance fond clair (#f7fafb) / fond noir (#090a0b), libellés cyan. #services/#avis/#faq sont en clair, #methode/#collaborer en noir : le rythme est bon. Les sections sont plus « éditoriales » (plus de texte) que le hero très visuel, mais la transition est propre. Avis : intégration réussie, avec les points 6 à 9 comme réserves.

## Cibles tactiles (44 px minimum)
Mobile 375 px :
- Le bouton menu ne ressort plus comme trop petit dans la liste, mais vérifier au doigt (icône 2 traits dans la zone haut-droite).
- Nouveaux liens trop petits : « Allo-Gaz » 63x21, « Boutik » 50x21, « bot Telegram » 101x21, « créez votre CV en HTML » 181x21 (liens dans le texte, 21 px de haut).
- Footer mobile : liens de nav verticaux (SERVICES 117x38, PROJETS 105x38, PARCOURS 137x38, COLLABORER 162x38, FAQ 47x38) : 38 px de haut, sous 44. MAIL 30x45 : trop étroit.
- Logo « Authentique-dev » 105x24.
- Conformes : « DEVIS WHATSAPP » 327x56 et les boutons CTA de section (hauteur ~48 px).
Desktop :
- Nav 27 px de haut, CTA haut-droit 19 px, « MAIL » 43x55, « COLLABORER » (bas gauche) 749x40, liens de la liste projets (Allo-Gaz 21 px, onglets BOUTIK / ALLO-GAZ / BMW M3 E30 36 px). Rendre ces zones plus grandes via du padding.
Les FAQ `summary` n'apparaissent pas dans la liste des petites cibles : OK (hauteur >= 44).

## Tailles de police
- Mobile : corps de texte des nouvelles sections à 16-17 px (bon). Mais 54 éléments à 14 px, 40 à 13,8 px, 26 à 13 px, 15 à 12 px : encore beaucoup de petits libellés (eyebrows, footer, légendes du hero). Cible : 14 px minimum, 16 px pour le texte courant.
- Listes de cartes #services : 15,2 px (ok). Boutons : 15 px (ok).
- Desktop : le rem fluide (0.833vw) réduit le texte sous 1440 px ; sur 1920 px le texte est correct (16 à 18,7 px). Toujours à borner avec `clamp()`.

## Contraste (nouvelles sections)
- #00727c sur #f7fafb : environ 5,4:1, conforme AA. Sur le fond de carte #dfe5e9 : environ 4,5:1, limite AA. Le libellé « ÊTRE TROUVÉ SUR GOOGLE » (16 px) passe de justesse ; « SUR DEVIS GRATUIT » aussi. À assombrir légèrement (par ex. #00656e) pour garder de la marge.
- Paragraphes d'intro : rgba(9,10,11,.7) sur clair, bon (~6:1). Sur fond noir : #b6c1c8 sur #090a0b, bon (~10:1).
- Numéros de carte « 01 » : rgba(9,10,11,.35) sur clair, environ 2,2:1, insuffisant mais décoratif (aria-hidden recommandé). Sur noir : rgba(255,255,255,.4) sur #2a2d36, environ 3:1, idem.
- Cyan #02d2e3 sur noir : excellent. Le cyan ne doit pas servir de texte sur fond clair (ici seul le point décoratif).
- Le gris « EMMANUEL BAGUEMZANRE » dans le hero reste faible (point 5).

## Décalage de mise en page (CLS)
- Mobile : 0,033 (scroll complet inclus). Bon.
- Desktop : 0,117 mesuré avec scroll complet (dépasse 0,1). L'audit précédent donnait 0,003 sans scroll. Le saut vient probablement de contenus qui apparaissent au scroll ou d'images lazy sans réservation d'espace : à confirmer par la mesure CrUX/Lighthouse sur chargement seul. Les images ont toutes des `width`/`height` HTML (voir Images), le suspect est donc plutôt l'injection de texte/hauteurs par JS (police ou animations).

## Images et alt
Inventaire (35 `img`, dont 2 sans src au chargement) :
- Corrigé : `about/sport|lecture|musique.webp` ont maintenant un alt descriptif (« Crampons de football… », « Livre ouvert… devant un MacBook », « Écouteurs filaires… ») et sont en WebP 500x888 avec `width`/`height` et `loading=lazy`.
- Corrigé : `about/portrait.webp` alt « Portrait d'Emmanuel Baguemzanre (Authentique), développeur full stack à Ouagadougou » (500x889, WebP).
- Corrigé : logo studio devenu `grido1-logo.webp` alt « Authentique-dev » (424x97, affiché 105x24), cohérent avec la marque.
- Alts timeline 01-07 : descriptifs, avec `lazy`. Mais `timeline/07.webp` mesure 1254x1254 alors que `width`/`height` indiquent 1420x1016 (ratio non respecté, affichage 268x192 : l'image est recadrée/déformée si pas de `object-fit`).
- Les 2 `img` à src vide et à alt vide (non remplies) : à retirer du HTML ou à remplir via JS, car elles sont inutiles et peuvent déclencher une requête vide.
- Décoratifs avec `alt=""` : icônes SVG, `circuit-spa.webp`, `flag-bf.webp` (2e), `logo-studio` : acceptable.
- `paddock/portrait.webp` alt « Authentique en costume » et `footer/figure.webp` alt « Authentique, en costume » : trop courts et quasi identiques. Préférer « Portrait d'Emmanuel Baguemzanre en costume » et mettre le second en décoratif ou le décrire autrement.
- Les 4 sections nouvelles (#services ... #faq) ne contiennent aucune image : bien pour la vitesse, mais le visuel manque (voir #avis).
- Aucun `srcset`/`sizes` : `paddock/portrait.webp` 1254 px affiché à 599 px, `footer/figure.webp` 1400 px à l'écran mobile, timeline 1420 px affichée à 268 px (5x trop grande) : poids inutile. Fournir des variantes 400/800 px.
- Les images hero ne sont pas en lazy (normal pour la LCP).

### Score Images : 82/100
- Alt text : 26/30 (tous les alts de contenu sont présents, 2 alts trop courts, 2 `img` vides inutiles)
- Formats : 26/30 (tout en WebP/SVG, plus de JPEG ; pas d'AVIF)
- Dimensionnement : 15/25 (width/height partout sauf 1 incohérence, mais aucun srcset et timeline/paddock/footer surdimensionnés)
- Chargement : 15/15 (lazy sur about/timeline, hero non lazy)
Total : 26+26+15+15 = 82/100.

## Priorités
1. Mobile : agrandir les liens du footer (hauteur 44 px+), « MAIL », et les liens en ligne dans les cartes (Allo-Gaz, Boutik, bot Telegram, CV HTML : `padding` ou `display:inline-block;min-height:44px`).
2. Remplacer ou enrichir #avis (vraies citations ou note) ; sinon la section nuit à la confiance.
3. Desktop : protéger la nav de la photo (fond flouté) et ne plus couper « AGENCES · STARTUPS · DEVS » ; espacer « WHATSAPP » du numéro.
4. Mobile : donner de l'air à « Sites web · boutiques · applications » (interligne, ou décaler la photo vers le bas).
5. Ajouter `srcset` aux images timeline, paddock, footer ; corriger le ratio de `timeline/07.webp`.
6. Assombrir #00727c sur fond de carte (#dfe5e9), marquer les numéros 01-04 comme décoratifs.
7. Vérifier le CLS desktop (0,117 avec scroll) et la cohérence de couleur des puces.
8. Remonter les libellés de 12-13 px à 14 px minimum.
