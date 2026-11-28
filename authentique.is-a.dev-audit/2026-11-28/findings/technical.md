# Re-audit technique SEO + sitemap : https://authentique.is-a.dev/ (2026-11-28)

**Score technique : 84/100** (précédent : 38/100)

| Catégorie | Avant | Maintenant |
|---|---|---|
| Crawlabilité (robots, sitemap) | Échec | Réussite |
| Indexabilité (canonical, H1, contenu) | Échec partiel | Réussite, 2 réserves (doublon Netlify, /cv sans slash) |
| Sécurité (en-têtes) | Partiel | Partiel+ (pas de CSP) |
| URL / redirections | Réussite | Réussite |
| Mobile | Réussite | Réussite |
| Core Web Vitals (potentiel) | Risque élevé | Risque moyen (non remesuré) |
| Données structurées | Échec | Réussite |
| Rendu JS | Échec partiel | Réussite |

Rendu navigateur non relancé : les chiffres de rendu (1214 mots bruts / 1386 rendus) viennent de la consigne.

## Corrigé depuis le dernier audit
- robots.txt : 200, `Allow: /` + ligne `Sitemap:` valide.
- sitemap.xml : 200, `application/xml`, XML valide, 2 URL (`/` et `/cv/`), absolues, en HTTPS, sans doublon. Lui-même cohérent avec les canonicals.
- Canonical sur `/` (l.15) et `/cv/` (cv/index.html l.8), tous deux auto-référencés.
- H1 présent dans le HTML brut (l.787), avec un `sr-only` plus la version animée en `aria-hidden`.
- Timeline, projets et footer en HTML statique (l.908, 967, 1051) que le JS remplace : l'écart brut/rendu est quasi supprimé.
- Ancres `#timeline`, `#paddock`, `#footer`, `#services` existent dans le HTML brut (l.908, 967, 1051, 917).
- OG, Twitter, favicon, apple-touch-icon, meta robots (`index, follow, max-image-preview:large`), geo.
- JSON-LD valide (parse JSON OK) : WebSite, ProfilePage, Person, ProfessionalService, Organization, avec `@id` croisés.
- 404.html : vrai statut 404, `noindex`, liens vers `/` et `/#paddock`.
- vercel.json : nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, cache 30 j sur `/assets/`.
- llms.txt présent (200).
- Tous les liens `href` de index.html testés : aucun cassé. Externes : GitHub, WhatsApp, Maps, allo-gaz-bf.vercel.app, bmwmtroisetrente.netlify.app, jsdelivr. Internes : `/favicon.png`, `/`, `cv/` (l.976, 1022, JS l.3785), `#services`. Chaque ancre cible existe.
- Pas de ID dupliqué dans le DOM réel. Les doublons vus par grep (`timeline`, `paddock`, `footer`, `tlH`, `padH`) sont le fallback statique et le gabarit JS (l.3660, 3773, 3834), qui le remplace via `mount.innerHTML`, donc un seul exemplaire à la fois.

## Encore ouvert
1. **Moyenne : pas de Content-Security-Policy.** Fix dans vercel.json, d'abord en `Content-Security-Policy-Report-Only`. Sources à autoriser : cdn.jsdelivr.net, googletagmanager.com, google-analytics.com, fonts.googleapis.com/gstatic, `worker-src blob:`, scripts inline.
2. **Faible : HSTS sans `includeSubDomains; preload`** (valeur Vercel par défaut, `max-age=63072000`). Facultatif.
3. **Moyenne : HTML de 300 Ko** (JS et CSS inline, non cacheables), Three.js/Lenis sur jsdelivr, polices Google bloquantes. LCP, INP et CLS non remesurés : lancer PageSpeed Insights / CrUX.
4. **Faible : cache HTML `max-age=0, must-revalidate`.** Normal pour du HTML. Le cache des assets est bon (30 j). Option : `immutable` si les fichiers sont versionnés.
5. **Faible : `access-control-allow-origin: *`** (inutile mais sans risque).

## Nouveaux constats
1. **Haute : doublon https://authentique-d.netlify.app/ toujours en ligne** (200, title « Authentique | Développeur Full Stack », 0 canonical, pas de noindex, pas de redirection). Risque de contenu dupliqué et de fuite de signaux vers l'ancien domaine. Fix : dans le projet Netlify, ajouter dans `netlify.toml` :
   `[[redirects]] from = "/*" to = "https://authentique.is-a.dev/:splat" status = 301 force = true`
   Sinon, supprimer le site, ou au minimum ajouter un `X-Robots-Tag: noindex` via `_headers` et un canonical vers le nouveau domaine.
2. **Haute : `/cv` (sans slash) renvoie 200 sans redirection, avec les assets relatifs cassés.** cv/index.html l.38 `href="style.css"` donne `/style.css` = 404, et l.178 `src="app.js"` donne `/app.js` (non vérifié, même schéma). La page apparaît sans style ni JS sur `/cv`. Fix :
   - cv/index.html l.38 : `href="/cv/style.css"`
   - cv/index.html l.178 : `src="/cv/app.js"` (vérifier les imports de `app.js`, `config.js`, `templates.js`, `verify.js`)
   - et/ou `vercel.json` : `"trailingSlash": true` (redirige `/cv` vers `/cv/`).
   Les liens internes (l.976, 1022, 3785) utilisent `cv/` avec slash : OK. Préférer `/cv/` en absolu pour plus de robustesse.
3. **Faible : `/index.html` répond 200** (doublon de `/`). Neutralisé par le canonical, donc sans danger. Option : `"cleanUrls": true` ou redirection 301.
4. **Faible : lastmod périmé.** sitemap.xml indique `2026-11-24` pour `/` et `/cv/`, alors que les deux pages ont changé le 2026-11-28 (commit et last-modified). Le JSON-LD `dateModified` (index.html, bloc ProfilePage) vaut aussi `2026-11-24`. Fix : mettre `2026-11-28` aux 3 endroits, à tenir à jour à chaque modification réelle (Google ignore un lastmod incohérent).
5. **Faible : og:image portrait 731x1300 (vertical)** avec `twitter:card=summary_large_image` (index.html l.28-35, 38). Le recadrage sera mauvais sur les partages. Fix : une image 1200x630 (`og-1200x630.jpg`) et mise à jour de `og:image:width/height` et `twitter:image`.
6. **Faible : `sameAs` limité à GitHub et Maps.** Ajouter LinkedIn, Facebook, etc. si ces profils existent. Renforce l'entité « Authentique-dev ».
7. **Faible : cv/index.html** n'a pas de lien sortant d'ancrage utile (`href="#"` l.61, 67 remplis par JS). Acceptable. Page mince, mais correctement indexable (canonical, OG, JSON-LD, un seul H1 l.49).

## Points demandés
- **google20dbf389de130c60.html** : 200, `text/html`, contenu `google-site-verification: google20dbf389de130c60.html`, sans meta robots. Il est techniquement indexable mais sans valeur : Google l'ignore normalement. Il ne faut pas le mettre dans le sitemap (bon choix). Ne le supprimer en aucun cas, la vérification Search Console en dépend. Option : `X-Robots-Tag: noindex` pour ce seul chemin dans vercel.json, sans effet sur la vérification. Priorité très faible.
- **Texte `sr-only` du H1 (l.787) et des H2 (l.838, 3663, 3779, 3840)** : pas un texte caché abusif. Technique d'accessibilité standard, le texte est le même que le visible (animé, `aria-hidden`). Seule réserve : le sr-only du H1 (« Authentique-dev : Emmanuel Baguemzanre, développeur web à Ouagadougou ») est plus riche que le texte visible « authentique ». Risque faible, il vaut mieux que le visible reste proche. Option : réduire à « Authentique-dev, Emmanuel Baguemzanre ».
- **Fallback statique `.ssr` remplacé par le JS** : l'équivalent est quasi identique (pas de cloaking). Garder le contenu statique synchronisé avec le gabarit JS (l.3660+).
- **Indexation** : `site:` = 0 résultat s'explique par la jeunesse du site. Actions : demander l'indexation de `/` et `/cv/` (inspection d'URL), soumettre sitemap.xml, obtenir des liens entrants (profils GitHub, LinkedIn, fiche Maps, PR is-a.dev), et corriger le doublon Netlify.

## Ordre de correction
1. Redirection 301 de authentique-d.netlify.app vers le nouveau domaine.
2. Assets de /cv/ en chemins absolus ou `trailingSlash`.
3. lastmod et dateModified, puis soumission du sitemap.
4. og:image 1200x630.
5. CSP en Report-Only, puis mesures CWV.
