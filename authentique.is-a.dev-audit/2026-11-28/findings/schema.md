# Audit Schema.org : authentique.is-a.dev (2026-11-28)

**Score : 82/100** (précédent : 0)

## 1. Détection
| Page | Format | Blocs | Rendu |
|---|---|---|---|
| `/` | JSON-LD `@graph` | WebSite, ProfilePage, Person, ProfessionalService, Organization (5 nœuds) | statique dans le HTML source |
| `/cv/` | JSON-LD | WebApplication (+ Offer, Person) | statique |

Aucun Microdata/RDFa. JSON valide, `@context` en `https://schema.org`, URLs absolues.

## 2. Validation par bloc
| Nœud | Statut | Remarques |
|---|---|---|
| WebSite | OK | `publisher` pointe vers `#studio` (existe). `name` + `alternateName` corrects pour le nom de site Google. Pas de SearchAction (inutile, la boîte de recherche des liens de site est retirée). |
| ProfilePage | OK | `mainEntity`/`about` -> `#person`. `dateModified` ISO 8601 OK. Recommandé par Google pour ProfilePage : `dateCreated` (absent, avertissement mineur). |
| Person | OK avec réserves | `homeLocation` de type `City` : accepté par schema.org (Place) mais atypique ; préférer `Place` avec `address` PostalAddress. `nationality` en `Country` OK. `award` en texte OK. `alumniOf` OK. `founder` sur Person est une propriété de **Organization**, pas de Person : schema.org l'attend sur Organization uniquement. C'est une **erreur de modélisation** (voir fix). `email` avec `mailto:` : acceptable. |
| ProfessionalService #studio | Valide, non éligible à un rich result | Voir §3. |
| Offer x4 | Avertissement | Offer sans `price`/`priceSpecification` : pas d'erreur (aucun rich result Product/Merchant ciblé), mais Search Console peut signaler « price manquant » seulement si la page est lue comme Product ; ici non. Option propre : utiliser `Service` directement dans `itemListElement` ou ajouter `priceSpecification` avec `priceCurrency` « XOF » et un `minPrice`. Ne pas inventer de prix. |
| Organization #allogaz | Minimal | Seul `name` + `founder` : manque `url`/`sameAs` pour que ce soit utile. Pas d'erreur. |
| WebApplication (/cv/) | OK | Éligible logiciel : Google exige `name`, `offers.price`, et `aggregateRating` ou `review` pour le rich result « Software App » ; **non éligible** sans note (n'inventer aucun avis). `applicationCategory` : préférer `UtilitiesApplication` ou `BusinessApplication` (valide). `author` redéclare `@type: Person` avec `@id` : sur /cv/ le graphe n'est pas présent, donc l'@id ne résout rien localement ; acceptable car URL absolue. |

## 3. Éligibilité LocalBusiness / ProfessionalService
Google n'a **pas** de rich result dédié « LocalBusiness » en SERP classique (il alimente surtout le Knowledge Panel/Maps via la fiche Google Business Profile). Les propriétés recommandées :
- address : **partiel** (locality + pays seulement, pas `streetAddress`). Voulu pour une activité à domicile / zone de service, cohérent avec Ouagadougou affiché sur la page.
- telephone : OK (+22665189025, cohérent avec le texte visible et la fiche GBP « 65 18 90 25 »).
- image, logo, url, description : OK. `logo` en favicon.png : vérifier taille >= 112x112 px.
- **openingHours / openingHoursSpecification : absent** (GBP indique ouvert jusqu'à 22:00).
- **priceRange : absent**.
- **geo : absent**.
- aggregateRating : volontairement absent. À NE PAS ajouter : 1 seul avis (4,0) sur GBP, avis tiers non affiché sur la page ; Google interdit le balisage d'avis non visibles / auto-référencés pour LocalBusiness.

## 4. Cohérence @id
Tous résolus : `#website`, `#webpage`, `#person`, `#studio`, `#allogaz`. Aucune référence orpheline. Remarque : `ProfilePage` a l'@id `#webpage` (pas de WebPage séparé), correct.

## 5. Cohérence avec le contenu visible et la fiche Google
- Téléphone : cohérent (visible +226 65 18 90 25).
- **Incohérence d'adresse** : le schéma et la page indiquent Ouagadougou ; la fiche Google affiche « 265 24 57, Bobo-Dioulasso » (ce qui ressemble à un numéro de téléphone fixe saisi dans le champ adresse, et la ville est Bobo). Il faut trancher : soit corriger la fiche GBP (zone de service Ouagadougou, adresse masquée), soit aligner le schéma. Google compare ces signaux NAP ; l'incohérence est le principal risque.
- Horaires 22:00 : visibles uniquement sur GBP, pas sur le site.
- Avis 4,0 / 1 avis : correctement non balisé.
- `Person.founder` Allo Gaz : visible (« cofondateur d'Allo Gaz »). Le schéma dit `founder`, la page dit cofondateur : légère nuance, utiliser `Organization.founder` array ou `foundingPerson`.
- `award` « Meilleur ingénieur en IA (2025) » : visible dans le parcours, OK.
- `alumniOf` : « Licence 3 » visible, OK.

## 6. Corrections recommandées (à coller)

### a) Person : retirer `founder` (non valide), garder `worksFor`, corriger `homeLocation`
```json
"homeLocation": {
  "@type": "Place",
  "name": "Ouagadougou",
  "address": { "@type": "PostalAddress", "addressLocality": "Ouagadougou", "addressCountry": "BF" }
},
"worksFor": [
  { "@id": "https://authentique.is-a.dev/#studio" },
  { "@id": "https://authentique.is-a.dev/#allogaz" }
]
```
(supprimer la ligne `"founder": [...]` du nœud Person)

### b) ProfessionalService #studio : ajouter horaires, priceRange, plages
Ne coller `openingHoursSpecification` que si les horaires réels sont affichés aussi sur le site (sinon ne pas l'ajouter). Les jours sont à confirmer par le propriétaire : seule l'heure 22:00 est connue.
```json
"priceRange": "Sur devis",
"currenciesAccepted": "XOF",
"openingHoursSpecification": [{
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  "opens": "08:00",
  "closes": "22:00"
}]
```
(`opens` 08:00 et les jours sont des valeurs à confirmer.) `priceRange` « Sur devis » est toléré mais Google préfère des symboles (`$$`) ou une fourchette ; si non voulu, omettre.

### c) areaServed : tous en `Country`/`City` OK ; ajouter `founder` sur Allo Gaz
```json
{
  "@type": "Organization",
  "@id": "https://authentique.is-a.dev/#allogaz",
  "name": "Allo Gaz",
  "founder": { "@id": "https://authentique.is-a.dev/#person" },
  "areaServed": { "@type": "Country", "name": "Burkina Faso" }
}
```
Ajouter `url` si Allo Gaz a un site.

### d) Offers : version plus propre (sans prix inventé)
Remplacer chaque `{ "@type": "Offer", "itemOffered": {Service} }` par :
```json
{ "@type": "Offer", "priceSpecification": { "@type": "PriceSpecification", "priceCurrency": "XOF" }, "itemOffered": { "@type": "Service", "name": "Création de site vitrine", "serviceType": "Création de site web", "areaServed": "Burkina Faso", "provider": { "@id": "https://authentique.is-a.dev/#studio" } } }
```
Ajouter `provider` dans chaque Service. Optionnel : acceptable de laisser sans prix.

### e) ProfilePage : ajouter `dateCreated`
```json
"dateCreated": "2026-01-01"
```
(remplacer par la vraie date de mise en ligne.)

### f) Alignement GBP (hors code)
Corriger sur la fiche Google le champ adresse (« 265 24 57 » n'est pas une adresse) et la ville (Bobo-Dioulasso vs Ouagadougou), ou passer en entreprise à zone de service. Ajouter les horaires sur le site si on les balise.

## 7. Barème
- Syntaxe/format : 20/20
- Graphe et @id : 18/20 (-2 `founder` sur Person)
- Entités clés (WebSite nom, Person, ProfessionalService) : 20/25 (-5 horaires/priceRange/geo absents)
- Cohérence contenu/GBP : 12/20 (adresse GBP divergente)
- Opportunités / extras : 12/15
Total : **82/100**

## 8. Opportunités manquantes
- BreadcrumbList : inutile sur une page d'accueil.
- FAQPage : la page a une section FAQ ; **ne pas** ajouter pour la SERP (rich results FAQ retirés le 7 mai 2026, bénéfice IA non confirmé). Priorité Info seulement.
- Review/AggregateRating : à ne pas ajouter tant que les avis ne sont pas affichés sur la page.
- VideoObject, Project/CreativeWork pour le portfolio : optionnel.
