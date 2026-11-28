# Performance (lab) - https://authentique.is-a.dev/ - 28/11/2026

Outil : Lighthouse 13.6.0, Chrome headless, catégorie performance. Pas de données terrain (CrUX) : pas de clé API, donc verdict CWV en lab uniquement.
JSON bruts : /private/tmp/claude-501/-Users-macbookpro-projet-web-portefolio/bbb37af7-dcd3-4fe4-ad64-791a17268ad8/scratchpad/lh2/ (mobile1-3.json, desktop1-2.json)

## Résultats

| Run | Score | FCP | LCP | TBT | CLS | Poids |
|---|---|---|---|---|---|---|
| Mobile 1 | 33 | 2,4 s | 9,4 s | 12 264 ms | 0 | 2,12 Mo |
| Mobile 2 | 66 | 1,9 s | 1,9 s | 1 698 ms | 0 | 2,12 Mo |
| Mobile 3 (run ajouté) | 69 | 1,6 s | 1,6 s | 1 336 ms | 0 | 2,12 Mo |
| Desktop 1 | 62 | 0,5 s | 0,5 s | 1 179 ms | 0 | 2,43 Mo |
| Desktop 2 | 59 | 1,1 s | 1,1 s | 1 192 ms | 0 | 2,43 Mo |

Le run mobile 1 est une valeur aberrante (tâche three.core.js de 7,1 s, CPU saturé). Avec seulement 2 runs, la médiane est une moyenne (mobile 49,5) : j'ai donc ajouté un 3e run mobile. Médiane des 3 runs mobile = 66.

Médianes retenues :
- Mobile : score 66 (LCP 1,9 s, TBT 1 698 ms, CLS 0, TTFB ~0,12 s, 2,12 Mo, 36 requêtes). Avec les 2 runs demandés seulement : 49,5 (fourchette 33-69, très instable).
- Desktop (médiane de 2 = moyenne) : score 60,5 (LCP ~0,8 s, TBT ~1 185 ms, CLS 0, 2,43 Mo, 38 requêtes).
- Score global pondéré (mobile 70 % / desktop 30 %) : 66 x 0,7 + 60,5 x 0,3 = **64/100** (fourchette 56-65 selon le run mobile retenu).

## Comparaison avec le 24/11

| | Avant | Maintenant |
|---|---|---|
| Mobile score | 62 | 66 (médiane de 3) |
| Mobile LCP | 2,8 s | 1,9 s |
| Mobile TBT | 2 290 ms | 1 698 ms |
| Poids mobile | 2,15 Mo | 2,12 Mo |
| Desktop score | 32 | 60,5 |
| Desktop LCP | 4,7 s | ~0,8 s |
| Desktop TBT | 740 ms | ~1 185 ms (en hausse) |

Gains nets sur LCP et sur le score desktop. Le TBT desktop a augmenté (740 à 1 185 ms) et la variance mobile est très forte. Le poids total est quasi inchangé car les gains sur les images "about" sont compensés par les nouvelles sections.

## Core Web Vitals (lab)
- LCP : réussi (<= 2,5 s) sur 2 runs mobile sur 3 et sur desktop. Échec en cas de pic CPU (run 1 : 9,4 s).
- CLS : réussi (0,000 partout).
- INP : non mesurable en lab. Le TBT sert de proxy et il est mauvais (1,2 à 1,7 s en médiane, jusqu'à 12 s). Risque réel d'INP médiocre sur mobiles modestes.

## Élément LCP
- Run mobile 2 et desktop : `h1.hero-name > span.rv` (texte "AUTHENTIQUE", révélé par une animation JS `data-rv="w"`). Sous-parties mobile : TTFB 533 ms, délai de rendu de l'élément 276 ms. Desktop : TTFB 550 ms, délai de rendu 748 ms.
- Run mobile 1 : `ul.meta-list li span` ("SITES WEB · BOUTIQUES · APPLICATIONS"), délai de rendu de 5 962 ms. Le texte attend que le JS lourd se termine.
- Le LCP est donc un texte, pas une image : il est bloqué par le JS (animation de révélation, three.js) et non par le réseau. Les polices auto-hébergées et le preload ont bien joué (font-display OK, score 1).

## Ressources bloquant le rendu
Aucune (render-blocking-insight vide). Le cache (cache-insight) et les polices (font-display) sont à 1.

## Tâches longues et main thread (mobile, run 2)
- three.core.js (jsdelivr) : tâche de 1 296 ms (7 112 ms au run 1), 2 615 ms de temps de boot au total. C'est le principal responsable du TBT.
- Script inline de index.html : 3 701 ms de boot au total, tâches de 230 ms, 151 ms, 92 ms.
- Tâche "Unattributable" de 587 ms (parse/style/layout) à ~2,1 s.
- Google Tag Manager : tâches de 187 ms et 128 ms, 329 ms de boot.
- Desktop : lenis.mjs 548 ms de tâche (1 066 ms de boot), three.core.js 654 ms.
- Charge main thread totale : 7,6 s sur mobile (mainthread-work-breakdown score 0).
- JS inutilisé : ~214 Kio. Images : ~230 Kio d'économie possible (image-delivery-insight).

## Plus gros transferts
alt-diffuse.webp 401 Ko, footer/figure.webp 268 Ko, person-diffuse.webp 208 Ko, three.core.js 203 Ko, gtm.js 180 Ko, timeline/01.webp 170 Ko, person-normal.webp 112 Ko, three.module.js 101 Ko, HTML 82 Ko, paddock/portrait.webp 76 Ko.

## Corrections prioritisées
1. **Reporter l'initialisation de three.js après le premier rendu** (impact fort, TBT et LCP). Charger la scène hero via `requestIdleCallback`/après `load` ou au premier événement utilisateur, et découper l'init (compilation des shaders, création des textures) en tâches < 50 ms. Utiliser un `modulepreload` seulement si la scène est visible immédiatement. Ajouter une version statique (poster WebP) en attendant, et ne pas charger la scène sur mobile bas de gamme (`navigator.hardwareConcurrency`, `deviceMemory`, `prefers-reduced-motion`).
2. **Ne pas faire dépendre le texte du hero (h1 et sous-titre) du JS** (impact fort sur LCP et sur la variance). Afficher le texte en HTML/CSS dès le premier paint et faire l'animation de révélation par-dessus (opacity/transform CSS), sans attendre le chargement de three.js/lenis.
3. **Découper et alléger le script inline** (3,7 s de boot mobile). Passer en module externe mis en cache, initialiser les sections par `IntersectionObserver`, et céder la main (`scheduler.yield()` ou `setTimeout`) dans les boucles d'init.
4. **Lenis** : 548 ms de tâche sur desktop. Initialiser après idle, ou désactiver le smooth scroll sur tactile (le natif suffit).
5. **Textures de la scène** : alt-diffuse 401 Ko, person-diffuse 208 Ko, normal 112 Ko. Compresser (KTX2/Basis ou WebP plus agressif, 1024 px max sur mobile) et charger après le premier rendu. Compresser aussi footer/figure.webp (268 Ko, hors écran : `loading="lazy"`, `decoding="async"`) et timeline/01.webp.
6. **GTM** (180 Ko, ~330 ms de boot) : retarder le conteneur après `load` ou à la première interaction, et retirer les balises inutiles.
7. **Self-host three.js et lenis** avec un build allégé (tree-shaking, import de `three.module.js` ciblé, ~214 Ko de JS inutilisé). Cela supprime aussi la dépendance à jsdelivr et le cache de 30 jours de vercel.json s'appliquerait à ces fichiers.
8. **Contrôler le coût des ~5 nouvelles sections statiques** : `content-visibility: auto` avec `contain-intrinsic-size` pour réduire le style/layout (tâche "Unattributable" de 587 ms), en surveillant le CLS (actuellement 0).

## Limites
Lab uniquement, simulation Lighthouse (throttling mobile 4G lent + CPU x4), un seul poste, forte variance entre runs (33 à 69 sur mobile). Rendu en navigation headless, sans indication de bac à sable désactivé dans les résultats. Valider avec CrUX/PSI une fois une clé API disponible. Aucun fichier du projet n'a été modifié.
