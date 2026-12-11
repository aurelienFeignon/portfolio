# Budget de performance

> Statut : **Phase 0 — en revue**
> Dernière mise à jour : 2026-08-11
> Les valeurs ci-dessous sont des **budgets initiaux**, à confronter aux mesures réelles en
> Phase 11. Un budget que l'on ajuste après mesure est sain ; un budget que l'on ajuste pour ne
> pas avoir à corriger le code ne l'est pas — tout relèvement doit être justifié par écrit.

---

## 1. Principe

La performance est un **critère fonctionnel** : une expérience 3D lente est une expérience ratée,
et un LCP dégradé est une perte de visiteurs et de classement.

Deux règles structurantes :

1. **Le contenu n'attend jamais la 3D.** Le bundle Three.js est chargé après l'interactivité du
   contenu, jamais en concurrence avec le LCP.
2. **On mesure avant d'optimiser.** L'outillage de mesure est mis en place tôt (Phase 5) ;
   l'optimisation est concentrée en Phase 11, sauf franchissement de budget.

---

## 2. Core Web Vitals

Profil de référence : **mobile milieu de gamme, réseau 4G throttlé (Lighthouse mobile)**, sur la
page d'accueil et sur une page de détail de projet.

| Métrique | Cible | Seuil bloquant | Notes |
|---|---|---|---|
| LCP | ≤ 1,8 s | **2,5 s** | Élément LCP = titre ou visuel documentaire, jamais le canvas |
| CLS | ≤ 0,02 | **0,05** | Le montage du canvas ne doit provoquer aucun décalage |
| INP | ≤ 150 ms | **200 ms** | Y compris pendant le chargement de la scène |
| TTFB | ≤ 400 ms | **600 ms** | Pages SSG servies depuis le VPS ; hors zone géographique, dépend du CDN (R-16, H-01b) |
| FCP | ≤ 1,2 s | 1,8 s | |
| TBT (lab) | ≤ 200 ms | 300 ms | Métrique la plus sensible au bundle 3D |

Rappel lié à l'auto-hébergement : le TTFB est mesuré **depuis au moins deux régions** en Phase 11.
Une bonne mesure depuis la région du VPS ne prouve rien pour un recruteur situé ailleurs.

## 3. Scores Lighthouse

| Catégorie | Desktop | Mobile |
|---|---|---|
| Performance | ≥ 95 | ≥ 85 |
| Accessibilité | **100** | **100** |
| Bonnes pratiques | ≥ 95 | ≥ 95 |
| SEO | **100** | **100** |

Accessibilité et SEO sont à 100 sans négociation possible : ce sont des exigences produit (§5
Vision), et ce sont les deux domaines où la 3D fait peser un risque.

### 3.1 Qui applique ces scores — ajouté en P4-13

⛔⛔ **Ils n'étaient appliqués nulle part.** Écrits ici depuis la Phase 0, ils n'existaient que dans
quatre documents : aucun gate, aucun parcours, aucune étape de CI ne produisait un score. C'est le
défaut du seuil de 400 Mo, découvert par P4-05 **en s'y référant** — *un seuil que rien ne fait
respecter n'est pas un seuil*. Relevé pendant l'inventaire de P4-12.

`scripts/check-lighthouse.mts` les mesure contre l'**image de production**, sur l'accueil et une
fiche (§2), en profil mobile et desktop. Il est branché sur `make ci` et sur la CI. **Trois manières
de juger, parce que les catégories ne se mesurent pas de la même façon** :

| Catégorie | Décide | Pourquoi |
|---|---|---|
| accessibilité, SEO | le **score**, à 100 | contrôles structurels : l'attribut est là ou il n'y est pas. Bloquants |
| bonnes pratiques | *aucun audit en échec* hors `is-on-https` et `redirects-http` | ⭐⭐ ces deux-là dépendent de l'**adresse d'interrogation** : le score vaut **78 en local** (`http://web:3000`, réseau Docker) et **100 en CI** (`http://localhost:3000`, contexte sûr aux yeux de Chrome). Juger sur le score ferait donc dépendre le verdict de l'endroit où l'on mesure ; la production est en HTTPS avec HSTS et un 308 |
| performance | rien : la valeur est **relevée** | dépend de la charge de la machine — mesurée à 100 puis 99 sur la même page à deux tirs. Un seuil bloquant produirait une CI rouge sur du code conforme |

⚠️ **Ce que cet audit ne mesure pas** : le réseau, le CDN et le TTFB depuis une autre région. Il juge
l'**artefact**, pas le service.

✅ **Le relevé qui fait foi est pris — 2026-08-20 (P4-16), Access levé**, contre
`https://aurelienfeignon.com`, même script avec `PLAYWRIGHT_BASE_URL` :

| Catégorie | Site réel | Banc local |
|---|---|---|
| accessibilité | **100** | 100 |
| SEO | **100** | 100 |
| bonnes pratiques | **100** | 78 — `is-on-https` et `redirects-http` échouent sur du HTTP nu |
| performance | **98** mobile · **100** desktop | 99–100 |

⭐⭐ **Le 78 local n'était pas une dette, c'était l'adresse d'interrogation** — la même page vaut 100
dès qu'elle est servie en HTTPS. Un seuil posé sur ce score aurait rendu le verdict dépendant de
l'endroit où l'on mesure ; le juger sur ses **audits** l'a rendu portable, et le site réel le
confirme.

---

## 4. Budget JavaScript

Mesures en **transfert gzip/brotli**, telles que rapportées par l'analyse de bundle.

| Élément | Cible | Seuil bloquant | Quand |
|---|---|---|---|
| ~~First Load JS partagé (toutes routes)~~ | ~~≤ 95 Ko~~ | ~~120 Ko~~ | **révisé, voir §4.1** |
| First Load JS partagé (toutes routes) | ≤ 136 Ko | **146 Ko** | Phase 1 |
| JS d'une page de contenu (hors partagé) | ≤ 25 Ko | **40 Ko** | Phase 4 |
| **JS total avant interactivité du contenu** | ≤ 120 Ko | **160 Ko** | Phase 4 |
| ~~Chunk 3D (three + R3F + drei, différé)~~ | ~~≤ 220 Ko~~ | ~~320 Ko~~ | **révisé, voir §4.3** |
| ~~Chunk 3D (three + R3F + drei, différé)~~ | ~~≤ 260 Ko~~ | ~~320 Ko~~ | **historique, Phase 5 (2026-08)** — remplacé par la ligne Phase 8 ci-dessous |
| ~~Chunk 3D après direction artistique~~ | ~~≤ 260 Ko~~ | ~~350 Ko~~ | **révisé, voir §4.3** |
| Chunk 3D après direction artistique | ≤ **300 Ko** | **350 Ko** | Phase 8 |

Le chunk 3D **n'entre pas** dans le budget « avant interactivité » : c'est précisément ce que
garantit l'ADR-0003. ✅ **Le test de non-régression existe depuis le 2026-08-25** (P5-09) :
`scripts/check-scene-isolation.mts`, exécuté par `pnpm bundle` donc par la CI, lit le **graphe de
dépendances** dans les source maps et refuse le build si un module `three` ou `@react-three` apparaît
dans le JavaScript de première visite. Voir §4.4.

Leviers prévus : import dynamique `ssr:false`, montage après idle, imports nommés depuis `drei`
(jamais l'espace de noms entier), pas de `three/examples` non nécessaires.

### 4.1 Révision du budget « First Load JS partagé » — 2026-08-11 (P1-12)

> ⚠️ **Un budget relevé après mesure, pas pour éviter de corriger du code.** La distinction est
> celle posée en tête de ce document, et elle est vérifiable ici : à la mesure, l'application ne
> contenait **aucun composant client**. Il n'y avait pas de code à corriger.

**Mesure** — Sur une application vide de tout JavaScript client (Next 16.3.0, React 19.2.8), le
socle chargé par toutes les routes pèse **126,0 Ko en gzip** : React, le runtime client de l'App
Router et le chargeur Turbopack. Les polyfills (`noModule`, 38,6 Ko) sont exclus : ils ne sont
servis qu'aux navigateurs hors périmètre (§5.6 de `vision.md`).

**Constat** — Le budget initial (95 Ko cible, 120 Ko bloquant) était **inférieur au plancher du
framework**. Il ne pouvait être tenu par aucune version du code, et une CI qui l'applique est rouge
le jour de sa création. Un tel seuil ne mesure rien : il se contourne ou se supprime.

**Décision** — Rebaser le budget sur ce qui est réellement sous le contrôle du projet : la **part
applicative ajoutée au-dessus du socle**.

| | Valeur | Signification |
|---|---|---|
| Socle mesuré | 126,0 Ko | Plancher du framework, remesuré à chaque montée de version |
| Marge applicative — cible | +10 Ko | soit **136 Ko** au total |
| Marge applicative — bloquante | +20 Ko | soit **146 Ko** au total |

La marge retenue est **plus stricte que l'intention initiale** (qui laissait implicitement 25 à
45 Ko d'application au-dessus d'un socle supposé plus léger). Justification : le portfolio est rendu
côté serveur, et sa richesse client vit dans la couche 3D, qui a son propre budget différé (320 Ko,
hors chemin critique). Le socle partagé n'a donc presque rien à porter.

Relevé au 2026-08-11 : **129,5 Ko**, soit **+3,5 Ko** applicatifs — le bootstrap du layout, sans
aucun composant client.

**À revoir en Phase 11** : le socle lui-même n'a pas été attaqué (il ne l'a pas été faute de temps
et faute d'enjeu à ce stade, l'application ne dépendant d'aucun JavaScript client). Si les Core Web
Vitals l'exigent, les pistes sont le fractionnement par route et la vérification de ce que Next 16
permet de retirer du runtime client.

**Vérification du gate** — Un composant client de 134 Ko de source ajouté au layout racine fait
échouer la mesure (82 Ko de JS de route contre 40 Ko bloquants, code de sortie 1). Le mécanisme a
été vu échouer avant d'être déclaré actif.

### 4.2 Le gate mesurait 4 pages sur 20 — corrigé le 2026-08-14 (Phase 3)

> ⚠️ **Un gate qui passait au vert en mesurant moins que ce qui existe.** La classe de défaut que ce
> dépôt traque, trouvée dans son propre outillage.

`scripts/check-bundle-budget.mts` énumérait les pages prérendues avec un `readdirSync` **non
récursif**. Jusqu'en Phase 3, le site n'avait qu'une route à la racine de `.next/server/app` : la
mesure était exacte, et rien ne signalait qu'elle ne descendait pas.

À l'arrivée du segment `[locale]`, il mesurait `/fr` et `/en` — jamais `/fr/projects`, jamais
`/fr/projects/augure`. Une page de détail qui aurait embarqué du JavaScript client serait passée
sous le budget **sans être vue**.

Constaté en lisant la sortie du gate (« Socle partagé par les **4** routes prérendues ») alors que le
build en annonçait 20. Corrigé par un parcours récursif.

**Relevé après correction (2026-08-14)** : **18 routes HTML** mesurées, socle partagé **129,5 Ko**
(inchangé depuis la Phase 1, dont +3,5 Ko applicatifs), et **0,0 Ko de JS propre sur les 18**. Le
site n'a toujours aucun composant client : la navigation et le lien de langue sont des balises
`<a>`, ce qui rend le profil `no-js` vrai par construction.

---

### 4.3 Le chunk 3D, mesuré AVANT installation — 2026-08-20 (P5-01)

R-08 demandait de vérifier la compatibilité des paquets. La mesure du **poids** ne lui était pas
demandée : elle a été faite parce qu'un budget qu'on découvre après l'installation n'est plus un
budget, c'est un constat. Bundle ESM minifié par esbuild dans un bac à sable jetable, `react` et
`react-dom` exclus (déjà dans le socle), gzip :

| Contenu du chunk | Minifié | **gzip** | Δ vs la ligne au-dessus |
|---|---|---|---|
| `three` seul (`export *`) | 712,8 Ko | **184,2 Ko** | — |
| R3F + `three`, scène **sans** `drei` | 877,6 Ko | **237,5 Ko** | + 53,3 Ko |
| + `drei`, **un** composant (`<Center>`) | 879,5 Ko | **238,4 Ko** | **+ 0,9 Ko** |
| + `drei`, **quatre** composants | 1 064,2 Ko | **303,7 Ko** | **+ 65,3 Ko** |
| + `drei` **entier** (`export *`) | 2 655,8 Ko | **802,8 Ko** | + 499,1 Ko |

⛔⛔ **Une première version de ce tableau ne mesurait rien, et elle avait l'air d'une mesure.** Elle
comparait un `export *` de `three` + R3F à un import de cinq symboles nommés incluant `drei` : le
sur-ensemble y pesait **moins** que son sous-ensemble, ce qui est impossible et signait des entrées
non comparables. ⭐⭐⭐ **Deux mesures ne se comparent que si leurs entrées ne diffèrent que par ce
qu'on veut mesurer** — trouvé en revue, sur la seule lecture du tableau, avant qu'un budget de phase
ne s'appuie dessus. Le harnais est versionné (`tools/compat-3d/`) précisément pour que ce genre de
correction n'ait pas à se refaire de mémoire.

⛔⛔ **Ce que les vrais chiffres disent** : `drei` coûte **peu par composant et beaucoup par
poignée**. Un composant est gratuit (+0,9 Ko) ; **quatre composants courants** — `Center`,
`Environment`, `OrbitControls`, `Text` — coûtent **+65,3 Ko** et laissent **16 Ko sous le seuil
bloquant** ; l'importer en entier coûte **2,5 fois ce seuil**. Le budget se joue donc sur la **forme
et le nombre** des imports, ce qu'aucun seuil ne dit et qu'un garde doit tenir (P5-02 ou P5-09).

**Constat sur la cible** — le **plancher mesuré est 237,5 Ko**, sans une ligne de `drei`. La cible de
220 Ko lui est **inférieure** : comme le budget « First Load JS » de la §4.1 avant sa révision,
aucune version du code ne peut la tenir, et un objectif que rien ne peut atteindre s'apprend à
s'ignorer. Le **seuil bloquant de 320 Ko** tient, mais avec **5 % de marge seulement** dès qu'on
emploie quatre composants de `drei`.

✅ **Décision D9, tranchée par l'exploitant le 2026-08-20 : cible à 260 Ko, seuil bloquant inchangé
à 320.** La cible est le plancher mesuré (237,5) plus une réserve d'environ **22 Ko**, soit un à deux
composants `drei`. La ligne de la **Phase 8 monte avec elle**, à **300 / 350** : son 260 / 350 avait
été dimensionné comme « la cible de la Phase 5 plus 40 », et la laisser en place aurait privé la
direction artistique de toute marge.

⭐ **Contrairement à la §4.1, aucune révision n'excuse ici du code existant** : la mesure précède
toute écriture de scène — il n'y a pas encore une ligne à corriger, et le chiffre retenu est celui
qu'on ne peut pas descendre, pas celui qu'on n'a pas su tenir.

*Ce qui rouvrirait la question* : une distribution de `three` sur mesure, ou une version amont qui
allège la distribution standard.

### 4.4 Le garde d'isolation de la scène — 2026-08-25 (P5-09)

Ce document réclamait depuis la Phase 0 un contrôle sur le **graphe** plutôt que sur la taille. Il
existe. Ce qu'il faut en savoir pour s'y fier — ou pour le réparer :

| Ce qu'il lit | Les scripts réellement référencés par le HTML prérendu de chaque route, `nomodule` compris |
|---|---|
| Comment | Le graphe de modules, lu dans les **source maps** (`sourceMappingURL` → `sources[]`) |
| Ce qu'il refuse | Tout module sous `node_modules/three/` ou `node_modules/@react-three/` |
| Où il tourne | `pnpm bundle`, donc `make bundle` et la CI (`pnpm build && pnpm bundle`) |

⭐⭐⭐ **Il porte un témoin, et c'est ce qui le distingue d'un contrôle décoratif.** Le même détecteur
est passé sur **tous** les chunks produits et doit y trouver la scène ; s'il ne la trouve nulle part,
le garde échoue en s'accusant lui-même. Sans cela, « zéro module 3D » ne distingue pas une absence
d'un instrument devenu aveugle — la faute exacte relevée en P4-16.

⛔⛔ **Deux repères écartés, tous deux mesurés** : la chaîne `node_modules/three/` **n'apparaît pas**
dans le code minifié (faux négatif jusque sur le chunk qui est fait de `three`), et le nom d'une map
**ne se déduit pas** de celui de son `.js` (Turbopack les nomme séparément).

⚠️ **Ce qu’il ne fait pas, écrit noir sur blanc** : il juge une **présence**, jamais une quantité. Le
poids du chunk différé — cible 300 Ko, seuil 350, voir §4.5 — reste mesuré à la main à chaque tâche, et le
compte des composants `drei` de la §4.3 n'est toujours gardé par rien de budgétaire.

---

### 4.5 Le chunk 3D de la carte mère — 2026-10-30 (P8-15i)

⚠️ Les chiffres courants sont désormais en §4.6 (après la refonte D15) ; cette section reste le
relevé de référence du chunk 3D mesuré à la main. Mesuré par
`make bundle`, `gzip -9` :

| Relevé | Valeur | Seuil |
|---|---|---|
| **Chunk 3D différé** (deux chunks du moteur, hors chemin critique) | **249,0 Ko** | cible 300 · bloquant 350 (Phase 8, §4.1) |
| Socle partagé | **128,7 Ko** | cible 136 · bloquant 146 |
| JS propre à chaque route | **14,4 Ko** | cible 25 · bloquant 40 |

Le plan de la carte (un JSON par locale) est un chunk différé **à part**, que ces 249,0 Ko ne
comptent pas ; son poids et les appels de dessin sont en [`carte-mere.md`](./carte-mere.md) §12.5,
où la mesure GPU réelle reste aussi à faire par l'utilisateur.

### 4.6 Après la refonte D15 — 2026-12-06 (P8-24)

Relevé par la CI de `main` après #141 (run `47659438814`, `check-bundle-budget.mts`, `gzip -9`).
⭐ Depuis P8-24, `check-scene-isolation.mts` relève aussi le **chunk 3D** à chaque build et refuse
le build au-delà du seuil bloquant de 350 Ko : le chiffre ne dépend plus d'un `make bundle` à la main.

| Relevé | Valeur | Avant (§4.5, 2026-10-30) | Seuil |
|---|---|---|---|
| Socle partagé | **128,6 Ko** | 128,7 Ko | cible 136 · bloquant 146 |
| JS propre à chaque route | **20,6 Ko** | 14,4 Ko | cible 25 · bloquant 40 |
| Chunk 3D différé | relevé par la CI à chaque build (ligne « Chunk 3D différé ») | 249,0 Ko | cible 300 · bloquant 350 |

**+6,2 Ko par route** : c'est le prix de la refonte dans le seul composant client (`SceneMount`,
ADR-0010) — le survol croisé (P8-20, #138) et les quatre animations d'accueil (P8-21, #140). Le
JavaScript applicatif reste celui de `SceneMount` : les pages n'en ajoutent aucun (la langue de
l'en-tête, la colonne latérale et la transition de P8-23 sont du HTML et du CSS). Marge restante :
4,4 Ko avant la cible, 19,4 Ko avant le seuil bloquant.

**Polices** (`src/ui/fonts.ts`, `next/font/local`, une seule graisse variable chacune) :

| Fichier | Poids | Préchargée |
|---|---|---|
| `inter-latin-wght.woff2` | **47,1 Ko** | oui (texte courant, élément LCP) |
| `jetbrains-mono-latin-wght.woff2` | **39,5 Ko** | non — mais la refonte l'affiche dès l'en-tête (« EN », étiquettes), donc chargée à la première visite |

**Lighthouse de la CI** (contre l'image de production, `check-lighthouse.mts`, §3.1) — relevé
avant la refonte (#135, run `47641173059`) et après (#142, run `47674279532`) :

| Page | Performance mobile | Performance desktop | Accessibilité · SEO |
|---|---|---|---|
| `/fr` | 71 → **70–71** | 69 → **69** | 100 · 100 |
| `/fr/experiences/askor` | 89 → **91–92** | 100 → **100** | 100 · 100 |

La refonte (survol croisé, quatre animations, halo) ne déplace pas la performance de labo. ⚠️ Le
69–71 de l'accueil n'est pas nouveau : c'est celui de la scène sur le runner partagé, relevé sans
être bloquant (§3.1).

⚠️ **Non mesuré par P8-24, et pourquoi** : les Core Web Vitals **du site réel** (la production est
derrière Cloudflare Access : toute mesure externe se heurte à la redirection) ; le GPU (draw calls,
triangles) après les couleurs par section et le halo, qui se lit sur un vrai appareil via
`?debug=scene` (`carte-mere.md` §12.5). Les deux restent à relever, avec le protocole de §6.3.

**Relevé de laboratoire après D16 et #174 — 2026-12-11** (commit `37ac149`,
[CI de main](https://github.com/aurelienFeignon/portfolio/actions/runs/48747864593)) :

| Page | Performance mobile | Performance desktop | Accessibilité · SEO |
|---|---:|---:|---|
| `/fr` | 99 | 70 | 100 · 100 |
| `/fr/experiences/askor` | 100 | 70 | 100 · 100 |

Le score « Bonnes pratiques » est de 78 sur les deux pages et les deux profils. D16 retire la
carte sous 60rem. Ce run unique sur l’image de CI ne permet pas d’attribuer les écarts de score à
un changement précis. Le relevé sur RTX 5050 Laptop couvre les quatre vues (19 appels et
39 498 triangles chacune, voir [carte mère §12.5](./carte-mere.md#125-mesuré-à-la-livraison-p8-15i-2026-10-30)).
Les Core Web Vitals en production restent à relever.

**Core Web Vitals locaux sur le site déployé — 2026-12-11.** Relevé fourni par l’utilisateur
depuis le panneau Performances de Chrome DevTools. Un chargement et une interaction clavier par page
sur ordinateur. Les captures ne montrent pas les réglages de cache et de limitation réseau.

| Page | LCP | Élément LCP | CLS | INP |
|---|---:|---|---:|---:|
| `/fr` · ordinateur | 0,89 s | Paragraphe d’introduction | 0 | 40 ms (clavier) |
| `/fr/experiences/augure` · ordinateur | 1,02 s | Titre de la fiche | 0 | 32 ms (clavier) |
| `/fr` · mobile émulé | 0,70 s | Paragraphe d’introduction | 0 | 0 ms (valeur affichée) |
| `/fr/experiences/augure` · mobile émulé | 0,65 s | Résumé de la fiche | 0 | 0 ms (pointeur, valeur affichée) |

Les quatre relevés locaux sont disponibles. Les données de terrain agrégées restent à établir.

## 5. Budget des assets 3D

| Élément | Cible | Seuil bloquant |
|---|---|---|
| Total GLB (compressé Draco ou Meshopt) | ≤ 1,5 Mo | **3 Mo** |
| Plus gros GLB isolé | ≤ 600 Ko | 1 Mo |
| Total textures (KTX2/Basis, ou WebP) | ≤ 1,5 Mo | **2,5 Mo** |
| Plus grande texture | 1024² | 2048² |
| Triangles affichés — desktop | ≤ 150 k | **250 k** |
| Triangles affichés — mobile (`lite`) | ≤ 50 k | **80 k** |
| Draw calls — desktop | ≤ 60 | **90** |
| Draw calls — mobile | ≤ 30 | **45** |
| Mémoire GPU (textures + géométries) | ≤ 120 Mo | **200 Mo** |
| Temps jusqu'à première image de la scène (desktop, cache froid) | ≤ 2,0 s | 3,0 s |

Ces budgets ne sont pas décoratifs : la Phase 8 impose une mesure **après chaque ajout d'objet**,
avec consignation `Avant / Après / Gain` dans le journal de phase.

---

## 6. Budget d'exécution (runtime)

| Métrique | Desktop (`full`) | Mobile (`lite`) |
|---|---|---|
| FPS en régime stable | ≥ 58 | ≥ 30 |
| FPS pendant une transition de caméra | ≥ 50 | ≥ 28 |
| Durée d'une image sur le thread principal | ≤ 8 ms | ≤ 16 ms |
| Allocations par image | ~0 (pas de création d'objet dans la boucle) | idem |

Règles d'implémentation associées : réutilisation des `Vector3`/`Quaternion` dans les boucles,
`frameloop="demand"` quand la scène est immobile, mise en pause du rendu quand l'onglet est masqué
ou le canvas hors écran.

### 6.1 ⛔⛔ Ce que la scène coûte VRAIMENT à rendre — mesuré le 2026-08-25 (P5-08)

Le panneau de diagnostic a rendu lisible un écart que personne n'avait chiffré :

| | Ce que le banc certifie | **Ce que le GPU rend** | Écart |
|---|---|---|---|
| Draw calls, desktop | 30 | **52** | + 22 |
| Triangles, desktop | 4 114 | **8 182** | **+ 73 %** |
| Draw calls, mobile (`lite`) | 20 | **20** | 0 |
| Triangles, mobile (`lite`) | 1 966 | **1 966** | 0 |

⭐⭐⭐ **Les deux chiffres sont justes, et ils ne comptent pas la même chose.** Le banc compte la
**géométrie de la scène** ; `renderer.info` compte **toutes les passes de rendu**. L'écart est
entièrement la **passe d'ombre** — la preuve tient en une ligne du tableau : au palier `lite`, où les
ombres sont coupées, les deux comptes coïncident **exactement**.

⛔ **Conséquence pour qui lit le panneau** : 52 draw calls n'est pas une régression de la scène. Les
libellés portent donc « toutes passes », faute de quoi le premier lecteur conclura le contraire.

⭐ **Le dossier de scène l'avait annoncé sans jamais le chiffrer** — *« la contrainte réelle sera le
coût des ombres, pas la géométrie »*. C'est maintenant mesuré : les ombres coûtent **73 % de plus que
toute la géométrie**, pour trois lumières dont une seule projette.

⚠️ **Ce que ce relevé ne dit pas** : rien sur le temps. Le coût d'une image mesuré ici — de l'ordre
de 1 à 2 ms sous SwiftShader, sans GPU — ne vaut pas pour du matériel réel. Les seuils du tableau
ci-dessus attendent toujours une mesure sur un vrai appareil (Phase 11, P11-08).

### 6.2 ⛔ La dette de TBT ouverte par la Phase 5 — 2026-08-25

Le critère de sortie de la Phase 5 — *« Core Web Vitals de la Phase 4 non dégradés »* — a été
**mesuré pour la première fois** à la clôture, en construisant une image depuis le commit de fin de
Phase 4 et en lançant le même Lighthouse contre les deux, sur la même machine.

| Métrique | Phase 4 | Phase 5 | |
|---|---|---|---|
| **LCP** | 1,7 s | **1,6 s** | ✅ le critère porte sur ceci |
| **CLS** | 0 | **0** | ✅ |
| **TBT** | 640 ms | **2 090 ms** | ⛔ **×3,3** |
| TTI | 2,9 s | 5,9 s | ⛔ ×2 |
| Score Lighthouse « performance » | 91–100 | **70–79** | reflet du TBT |

✅ **Le critère est tenu au sens strict** : LCP et CLS sont les métriques qu'il nomme, et les deux
sont inchangés. ADR-0003 promettait que le canvas n'entre jamais dans le chemin critique du LCP —
c'est désormais mesuré, pas seulement promis.

⛔ **Mais le coût est réel et il est ici chiffré** : +1,45 s de blocage du thread principal, dus à la
compilation de 875 Ko de JavaScript, à la création du contexte WebGL, aux shaders et aux géométries.

⚠️ **Conditions de la mesure, sans lesquelles ces nombres ne veulent rien dire** : image de
production locale, **sans GPU** (SwiftShader), sur une machine par ailleurs chargée. Le coût sur un
appareil réel — GPU présent, CPU plus faible — n'est pas connu.

**À traiter en Phase 11**, avec une mesure sur matériel réel. Pistes, dans l'ordre où elles se
défendent : découper le chunk 3D pour étaler la compilation, différer la construction des géométries
au premier rendu, réduire la carte d'ombre au montage.

⛔⛔ **Ce qu'il ne faut PAS faire** : allonger l'échéance du `requestIdleCallback` pour sortir le
montage de la fenêtre de mesure de Lighthouse. Le coût ne disparaîtrait pas — seul l'instrument
cesserait de le voir.

⛔⛔ **Le 2 090 ms de ce tableau n'a pas été reproduit** par la mesure de référence du 2026-10-23
(§6.3) : médiane **544 ms** sur 5 tirs, au même endroit. C'était une valeur unique, lue à la main, et
§6.3 montre qu'un tir isolé peut s'écarter d'un facteur 4. La dette existe — elle est **mesurée** en
§6.3 —, mais son chiffre est celui-là, pas celui-ci.

### 6.3 ⭐⭐ La mesure de référence — protocole et premier relevé, 2026-10-23

**Pourquoi.** §6.2 reposait sur une seule valeur par métrique, lue à la main dans des rapports jamais
archivés, sans savoir quel palier la scène avait monté ; `check-lighthouse.mts` ne sort aucun temps.
Aucune commande ne pouvait reproduire le chiffre sur lequel la Phase 11 et la refonte NEXUS doivent
se juger.

**Le protocole** — `make build && make perf-baseline` (`scripts/measure-performance.mts`) :

| Élément | Règle | Ce qu'elle évite |
|---|---|---|
| Tirs | **5** par configuration (`RUNS`), médiane et étendue | prendre un tir aberrant pour un effet |
| Configurations | `/fr` et une fiche, mobile et desktop — les profils du gate, **partagés** (`scripts/lighthouse-profiles.mts`) | deux séries bridées différemment, donc incomparables |
| Témoin | la **même image**, Chromium lancé sans API 3D | attribuer à la scène ce qui vient du reste du site |
| Palier | **lu dans la page** (`performance.mark('scene:tier:…')`, audit `user-timings`) ; un témoin qui ne rapporte pas `none` **arrête** la mesure | mesurer une scène dont on ignore la forme |
| Ordre | tirs entrelacés scène / témoin | qu'une dérive de charge pèse sur une seule série |
| Conditions | commit, image, Lighthouse, Chromium, `benchmarkIndex`, charge de l'hôte — dans le résumé | une médiane qui ne se compare à rien |

Le résumé de chaque relevé est versionné dans [`docs/mesures/`](./mesures/) ; les rapports complets
restent dans `.perf/`, hors dépôt. ⚠️ **Sur cette machine**, `docker-compose.prod.yml` publie le port
3001 que Grafana occupe : surcharger avec `ports: !override []` (fichier hors dépôt passé par
`COMPOSE_PROD`), comme pour `make e2e-prod`.

**Premier relevé** — commit `1ecfdb3` (le code servi en production, `2fa1f4f`, plus le repère de
palier), image `sha256:314608a9…`, Lighthouse 13.4.1, HeadlessChrome 151, sans GPU (SwiftShader),
`benchmarkIndex` médian 3 154, hôte à 20 cœurs chargé à ~13. Résumé :
[`2026-10-23-reference-1ecfdb3.json`](./mesures/2026-10-23-reference-1ecfdb3.json).

| Page · profil | Palier | TBT scène | TBT témoin | **Coût de la scène** | Thread principal (écart) | LCP scène / témoin |
|---|---|---|---|---|---|---|
| `/fr` · mobile | `lite` | 544 ms *(509–1 113)* | 61 ms | **+483 ms** | +805 ms | 1 656 / 1 654 ms |
| fiche · mobile | `lite` | 596 ms *(474–940)* | 57 ms | **+539 ms** | +860 ms | 1 654 / 1 656 ms |
| `/fr` · desktop | `full` | 135 ms *(98–207)* | 0 ms | **+135 ms** | +329 ms | 471 / 471 ms |
| fiche · desktop | `full` | 135 ms *(106–190)* | 0 ms | **+135 ms** | +308 ms | 473 / 472 ms |

CLS **0** partout.

**✅ Établi par cette mesure :**

1. **Le TBT de référence est ~550–600 ms en mobile, pas 2 090.** Le tir le plus haut de la série
   (1 113 ms) coïncide avec un `benchmarkIndex` tombé à 1 904 contre ~3 200 : un pic de charge de
   l'hôte, pas le site. Le tir d'essai qui a précédé la série a rendu **2 182 ms** pour un indice
   normal — un seul échantillon, cause non établie. ⭐⭐ *Un tir isolé peut s'écarter d'un facteur 4 :
   aucun chiffre de TBT de ce dépôt ne s'énonce plus sans sa médiane et son étendue.*
2. **En mobile, la scène mesurée est `lite` — sans ombres.** L'émulation mobile de Lighthouse rend
   `(pointer: fine)` faux. La carte d'ombre 2048² ne peut donc **pas** expliquer le TBT mobile, et la
   piste « réduire la carte d'ombre » de §6.2 ne vaut que pour le desktop.
3. **Le coût est entièrement celui de la scène.** Sans elle, le site tient la cible de §2 (TBT ≤ 200
   ms) avec une large marge ; avec elle, il dépasse le seuil bloquant (300 ms) en mobile. LCP et CLS
   ne bougent pas : ADR-0003 tient — le canvas n'entre pas dans le chemin critique.
4. **Ce n'est pas l'analyse du chunk 3D qui coûte.** Décomposition du thread principal en mobile
   (`mainthread-work-breakdown`, écart des médianes) : *Script Evaluation* **+361 à +393 ms**,
   *Other* **+293 à +468 ms**, *Script Parsing & Compilation* **+57 à +60 ms** seulement. Le chunk de
   three, à lui seul, porte 611 à 655 ms d'exécution (`bootup-time`).

**⚠️ Encore des hypothèses :**

- *Other* serait le travail WebGL — création des contextes, compilation des shaders sous
  SwiftShader. Lighthouse ne l'attribue pas ; une trace de performance le dirait.
- La part de la **double création de contexte** (sonde de capacité, puis `<Canvas>`) n'est pas isolée.
- Le coût sur un appareil réel, GPU présent, reste inconnu — la Phase 13 le mesurera.

**Pour la suite** : toute comparaison — NEXUS contre le bureau, une optimisation contre son point de
départ — se fait **par ce protocole, sur la même machine, à `benchmarkIndex` comparable**. Un relevé
dont l'indice médian s'écarte de plus de 20 % de celui de la référence se refait.

### 6.4 ⭐⭐ Critère de sortie de la Phase 7 — « aucune régression des Core Web Vitals », 2026-10-29

**Protocole** : celui de §6.3, sur trois images de production construites le même matin depuis
`1ecfdb3` (le bureau, la référence de §6.3), `854d1fe` (#58, NEXUS en production) et `483c406`
(`main`). Même machine, même outillage pour les trois — Lighthouse 13.5.0, HeadlessChrome 156, sans
GPU — et un contenu identique (`git diff 1ecfdb3 main -- content` est vide) : les images ne diffèrent
que par le code et les dépendances. Résumés : [`854d1fe`](./mesures/2026-10-29-p7-854d1fe.json),
[`483c406`](./mesures/2026-10-29-p7-483c406.json),
[`1ecfdb3`](./mesures/2026-10-29-p7-1ecfdb3-outillage-actuel.json).

⚠️ Un premier passage sous charge (hôte à 19-20 sur 20 cœurs) a été écarté pour son TBT ; rejoué en
A B A B, ses LCP restent à moins de 40 ms, CLS 0.

LCP médian, ms (scène / témoin sans scène) — CLS **0** sur les 40 audits de chaque image :

| Page · profil | `1ecfdb3` bureau | `854d1fe` NEXUS | `483c406` `main` |
|---|---|---|---|
| `/fr` · mobile | 1 656 / 1 655 | **2 204 / 2 203** | **2 214 / 2 209** |
| fiche · mobile | 1 656 / 1 654 | **2 208 / 2 212** | **2 208 / 2 209** |
| `/fr` · desktop | 469 / 471 | 473 / 470 | 473 / 475 |
| fiche · desktop | 469 / 470 | 471 / 478 | 471 / 473 |
| *`benchmarkIndex`* | *3 303* | *3 352* | *3 307* |

**✅ Établi :**

1. **Depuis la mise en production de NEXUS, aucune régression** : `854d1fe` → `main`, LCP à ±10 ms
   près sur les huit configurations, CLS 0. Ni les six commits de `src/` qui séparent les deux
   (`git log 854d1fe..main -- src`), ni les mises à jour de Next, R3F et drei, n'ont bougé les Core
   Web Vitals.
2. ⛔ **Mais #58 a porté le LCP mobile de 1,66 à 2,21 s (+550 ms)**, au-dessus de la cible de §2
   (1,8 s), sous le seuil bloquant (2,5 s). En ordinateur, rien. Et ce n'est **pas le canvas** : le
   témoin, lancé sans API 3D, prend exactement le même écart. ADR-0003 tient — la scène n'entre pas
   dans le chemin critique —, c'est la page qui a changé.
3. **L'élément LCP n'a pas changé** — le paragraphe d'accroche (`main > p.lead`), dans les deux
   versions — et il **s'affiche au premier rendu** : sans bridage, le LCP *observé* égale le FCP
   (294 ms bureau, 180 ms `main`). Les transferts sont quasi identiques (154 contre 159 Ko, 13 contre
   12 requêtes). Les 550 ms naissent donc dans la **simulation** Lantern du réseau mobile, pas d'un
   affichage retardé.

**⚠️ Non établi** : ce qui, dans #58, fait simuler à Lantern un LCP plus tardif — le graphe de
dépendances qu'il construit, pas l'affichage. Une trace (`lcp-discovery-insight`, ordre des
requêtes jusqu'à l'événement LCP) le dirait ; non fait. Et P7-03 et P7-08 ont été livrées
**par** #58 : l'écart tombe dans le périmètre de la Phase 7. ✅ **Arbitrage D13 (2026-10-29) : critère
tenu, Phase 7 close**, l'écart porté en dette par **P11-11**.

### 6.5 ⭐⭐ P11-11 — l'écart de LCP de §6.4 n'apparaît pas sous un bridage réel, 2026-10-29

**Le LCP de §6.4 est celui de Lantern** (`throttlingMethod: simulate`) : Lighthouse charge la page
sans bridage, puis **calcule** ce qu'elle aurait donné sur un téléphone. Le LCP observé, lui, égale
le FCP dans les deux versions.

**L'expérience** : les mêmes images (`1ecfdb3`, et `483c406` — `main` du matin, **avant** P8-12), le
même Lighthouse, mais un bridage **réel** — `THROTTLING=devtools make perf-baseline`, option née de
cette tâche (mobile seulement : le profil ordinateur ne porte aucun bridage que `devtools` lise).
Résumé : [`2026-10-29-p11-11-bridage-reel.json`](./mesures/2026-10-29-p11-11-bridage-reel.json).

⚠️ **Une série déséquilibrée, et dite telle.** Les passages se sont faits par blocs, pas entrelacés,
et un redémarrage de l'hôte (12:46, heure de Paris) a coupé le second passage du bureau : 4 à 5 tirs
pour `1ecfdb3`, tous avant, contre 6 pour `483c406`, dont la moitié sur un hôte au repos.

| Mobile, bridage réel — médiane (ms) | LCP `1ecfdb3` | LCP `483c406` | TBT `1ecfdb3` | TBT `483c406` |
|---|---|---|---|---|
| `/fr` · scène | 1 284 | 1 246 | 355 | **1 072** |
| `/fr` · témoin | 1 631 *(1 233–2 282)* | 1 293 | 68 | 63 |
| fiche · scène | 1 266 | 1 272 | 589 | 356 |
| fiche · témoin | 1 291 | 1 268 | 85 | 77 |

✅ **Établi** :

1. **Le LCP égale le FCP dans chacun des tirs**, dans les deux versions : l'accroche s'affiche au
   premier rendu.
2. **Aucun écart de LCP mesurable** : les fiches, les séries les plus stables, sont à 25 ms près, et
   aucune configuration ne reproduit les +550 ms simulés. ⛔ « `main` plus rapide », en revanche, ne
   s'affirme pas : le témoin du bureau à 1 631 ms est la médiane de quatre tirs dispersés, pris sur
   un hôte chargé.
3. **Le TBT, lui, reproduit sous un bridage réel ce que mesurait la simulation**
   (`nexus-prototype.md` §6.2) : l'accueil avec scène triple, les fiches baissent, le témoin ne
   bouge pas. C'est le coût connu de NEXUS au palier `lite` sans GPU, pas un fait nouveau.

⭐ **Ce que Lantern compte** : dans `483c406`, la seule tâche longue simulée — l'exécution du chunk
principal, 211 ms de script contre 134 pour le bureau — se termine au moment même du LCP simulé
(≈ 2 210 ms) ; dans le bureau, elle démarre **après** lui. Lantern fait donc attendre le LCP derrière
ce chunk. ⚠️ Pourquoi l'ordre bascule n'est pas établi.

⚠️ **Ce que cela ne dit pas** : un vrai téléphone (P8-11), ni `main` après P8-12, non remesuré — deux
redémarrages de l'hôte ont suivi les mesures, et rien de lourd n'y a été relancé. Le score
Lighthouse « performance » **reste** pénalisé, c'est Lantern qu'il lit ; aucune porte de ce dépôt ne
le juge (`check-lighthouse.mts` : accessibilité, SEO, bonnes pratiques).
⭐⭐ *Un LCP simulé qui bouge alors que le LCP observé ne bouge pas se tranche par un bridage réel,
pas par une optimisation.*

---|---|---|
| `/fr` · scène | 1 284 | 1 246 |
| `/fr` · témoin | 1 631 | 1 293 |
| fiche · scène | 1 266 | 1 272 |
| fiche · témoin | 1 291 | 1 268 |

✅ **Établi** : en bridage réel, `main` n'est **pas plus lent** que le bureau — égal ou meilleur dans
les quatre configurations, sous la cible de §2 (1,8 s) — et le LCP égale le FCP **dans chacun des
tirs** : l'accroche s'affiche au premier rendu.

⭐ **Ce que Lantern compte, et qui explique l'écart** : dans `main`, la seule tâche longue simulée —
l'exécution du chunk principal, 211 ms de script contre 134 pour le bureau — se termine au moment
exact du LCP simulé (≈ 2 210 ms) ; dans le bureau, elle démarre **après** lui. Lantern fait donc
attendre le LCP derrière ce chunk. ⚠️ Pourquoi l'ordre bascule n'est pas établi ; il n'a pas
d'effet mesurable sous un bridage réel.

⚠️ **Ce que cela ne dit pas** : un vrai téléphone (P8-11). Et le score Lighthouse **reste** pénalisé —
c'est Lantern qu'il lit —, ce qui n'est pas un critère de ce dépôt (§6.4 juge LCP et CLS).
⭐⭐ *Un LCP simulé qui bouge alors que le LCP observé ne bouge pas se tranche par un bridage réel,
pas par une optimisation.*

---

## 7. Budget serveur (VPS)

Conséquence directe de l'auto-hébergement : les ressources sont finies et à ma charge.

| Métrique | Cible | Seuil d'alerte |
|---|---|---|
| RSS du conteneur en régime stable | ≤ 250 Mo | 400 Mo |
| *(relevé 2026-08-11 : **51 Mo** au repos, image de production)* | | |
| CPU en régime stable | ≤ 5 % | 25 % |
| Temps de réponse d'une page SSG (origine) | ≤ 50 ms | 150 ms |
| Taille de l'image Docker de production | ≤ 250 Mo | 400 Mo — **bloquant en CI depuis P4-05** |
| *(relevé 2026-08-11 : **381 Mo**, dont 340 Mo d'image de base — voir §7.1)* | | |
| *(relevé 2026-08-14, fin de Phase 3 : **385 Mo** — +4 Mo, le runtime du proxy)* | | |
| *(⚠️ **relevé 2026-08-16, P4-05 : 268,6 Mo** — dont 229,1 Mo d'image de base et 38,7 Mo d'application. Les deux relevés ci-dessus sont **périmés de ~117 Mo**, voir §7.2)* | | |
| Durée de démarrage à froid du conteneur | ≤ 5 s | 15 s |
| Taux de succès du cache CDN sur `/_next/static` | ≥ 95 % | — |

### 7.2 Ce que la mesure de P4-05 a corrigé — et ce qu'elle a révélé

⛔⛔ **Le chiffre de 385 Mo était faux de ~117 Mo, et il gouvernait une décision de
planification.** P4-05 était isolée et repoussée après P4-06 « parce qu'elle fait entrer ~7 Mo de
runtime MDX dans une image qui n'a que 15 Mo de marge ». Mesure du 2026-08-16, même cible
(`runner`), même digest de base, même architecture que la CI :

| Relevé | Documenté | Mesuré |
|---|---|---|
| Image de production | 385 Mo | **268,6 Mo** |
| dont image de base (digest épinglé, amd64) | 340 Mo | **229,1 Mo** |
| dont couche applicative | 41 Mo | **38,7 Mo** |
| Marge sous le seuil bloquant | 15 Mo | **131 Mo** |

Et le coût réel du runtime MDX, mesuré avant/après sur la même machine : **+0,5 Mo** (38,2 → 38,7 Mo
de couche applicative), non ~7.

⛔⛔⛔ **Le seuil de 400 Mo n'était appliqué nulle part.** L'étape « Mesurer la taille de l'image »
écrivait la valeur dans le résumé de la CI et n'en faisait rien. Un seuil que rien ne fait respecter
n'est pas un seuil — et c'est la tâche censée le consommer qui l'a découvert, en s'y référant.
Il est **bloquant depuis P4-05**, par comparaison en octets (`image inspect`, et non `image ls` qui
rend une chaîne déjà arrondie).

⭐⭐ La leçon dépasse le chiffre : **un nombre recopié dans quatre documents et jamais remesuré finit
par décider seul.** Celui-ci a réordonné une phase.

### 7.1 Taille de l'image de production — dépassement de la cible constaté (P1-13)

**Mesure (2026-08-11)** : 381 Mo au total, dont **41 Mo d'application** (`standalone` 40,1 Mo +
statiques 0,6 Mo) et **340 Mo d'image de base** `node:24-bookworm-slim`.

La cible de 250 Mo n'est atteignable par **aucune** image Node officielle : `node:24-alpine` pèse
234 Mo à elle seule, `node:24-trixie-slim` 335 Mo. Le dépassement ne vient donc d'aucun choix du
projet.

**Décision : ne rien changer, et ne pas relever le seuil non plus.** L'image reste sous le seuil
bloquant (400 Mo), et passer à Alpine — seule piste qui gagnerait ~100 Mo — coûterait la parité
glibc entre l'étage de build et l'étage d'exécution, avec un risque direct sur `sharp` en Phase 4.
Ce n'est pas un arbitrage à rendre sous pression d'un chiffre, et il modifierait l'ADR-0007.

**Ce qui compte réellement pour l'exploitation** : à chaque déploiement, seule la couche applicative
est transférée, soit **41 Mo**, l'image de base étant déjà présente sur le VPS. Le rollback consiste
à redémarrer une image déjà locale. La cible de 250 Mo mesurait la mauvaise grandeur.

**À trancher en Phase 11** (avec la mesure de consommation réelle du VPS) : remplacer cette ligne de
budget par « couche applicative par déploiement ≤ 60 Mo », qui est la quantité pilotable.

**Relevé 2026-08-20 (P5-04)** : **281 Mo**, contre 273 avant l'entrée de la scène. Les +8 Mo se
décomposent en ~1 Mo de moteur 3D dans la sortie `standalone` et **~7 Mo de cartes de sources**,
émises depuis cette tâche.

⛔ **Elles ne sont pas un confort : un gate les exige.** Le chunk 3D pèse 864 Ko minifié, ce qui
franchit le seuil de « gros JavaScript de première partie » de Lighthouse — et son audit
`valid-source-maps` échoue pour tout script de cette taille servi **sans** carte. L'applicatif seul
n'atteignait pas ce seuil ; la scène l'y amène. ⭐⭐ Comme « bonnes pratiques » est jugée sur ses
**audits** et non sur son score (§3, décision de P4-13), le constat ne pouvait pas être excusé — et
c'est exactement ce que cette décision cherchait à obtenir : elle a produit son premier refus.

⭐ **Le coût n'est pas payé par les visiteurs** : une carte n'est téléchargée que par un navigateur
dont les outils de développement sont ouverts. Elle pèse dans l'image, pas dans le transfert.

Ces chiffres sont dimensionnants pour H-01a (2 vCPU / 2 Go). L'optimisation d'images `next/image`
consomme le CPU du VPS : les visuels sont donc pré-dimensionnés au build et le cache d'images est
placé sur un volume persistant, pour ne pas recalculer après chaque déploiement.

---

## 8. Méthode de mesure

| Quand | Quoi | Comment |
|---|---|---|
| À chaque PR | Taille des bundles | Analyse de bundle + assertion sur les seuils, en gate CI (à partir de P1-10) |
| À chaque PR | Absence de `three` dans les chunks initiaux | Test de graphe de dépendances (à partir de P5) |
| Phase 5, 8, 11, 13 | Triangles, draw calls, mémoire GPU | `renderer.info` relevé dans un panneau de diagnostic activable |
| Phase 5, 8, 11, 13 | FPS | Relevé sur matériel réel, pas en émulation |
| Phase 11, 15 | Core Web Vitals lab | Lighthouse, profils desktop et mobile |
| Avant et après tout changement de la scène | TBT, LCP, CLS, thread principal — avec et sans scène | `make perf-baseline`, protocole de §6.3 : 5 tirs, médiane, palier lu, témoin |
| Phase 11, 15 | TTFB multi-région | Mesure depuis au moins deux localisations |
| Continu (post-release) | Vitals terrain | Mesure côté client sans cookie, agrégée — si et seulement si H-08 tient |

Le panneau de diagnostic est développé dès la Phase 5 : mesurer tôt coûte peu, découvrir tard coûte
une refonte.

---

## 9. Procédure en cas de dépassement

1. **Mesurer** et consigner `Avant`.
2. **Identifier** la cause précise (bundle, asset, boucle de rendu, requête).
3. **Corriger**, puis re-mesurer et consigner `Après / Gain`.
4. Si le budget reste dépassé : **arbitrage explicite** — réduire l'ambition de la scène (palier
   `lite` élargi, objet retiré) plutôt que relever le seuil.
5. Un seuil n'est relevé qu'avec une justification écrite dans la roadmap et, s'il est structurant,
   un ADR mis à jour.

> Ordre de priorité en cas de conflit :
> **accessibilité > indexabilité > performance du contenu > richesse de la scène 3D.**
> Cet ordre est la règle d'arbitrage du projet ; il est rappelé ici parce que c'est en Phase 8
> qu'il sera tentant de l'oublier.
</content>
