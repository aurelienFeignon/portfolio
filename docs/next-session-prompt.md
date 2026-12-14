# Prompt de reprise — session suivante

> À copier-coller tel quel dans une nouvelle session Claude Code ouverte **à la racine du dépôt**.
> Mettre à jour la section « État » à chaque fin de tâche.

---

```text
Tu reprends le développement de mon portfolio de développeur Full-Stack.
Répertoire de travail : **la racine de ce dépôt**, où que tu la trouves.

⚠️ Ne suppose pas un chemin. Ce prompt a longtemps annoncé
`/home/aurel/projects/portfolio` ; sur une autre machine le dépôt est ailleurs, et une session
ouverte au mauvais endroit relit un autre projet en silence — c'est arrivé, et le rapport était
crédible de bout en bout. Constate le chemin (`git rev-parse --show-toplevel`) au lieu de le croire.

## Avant toute chose

Lis, dans cet ordre, et ne me demande pas de te les résumer :

1. docs/roadmap.md            ← source de vérité des tâches et des statuts, commence par « Jalons »
2. docs/vision.md             ← vision, contraintes, risques, hypothèses
3. docs/architecture.md       ← architecture, Docker, déploiement VPS
4. docs/adr/README.md         ← index des décisions + journal des révisions
5. docs/testing-strategy.md   ← ce qui est testé, comment, seuils de couverture
6. docs/performance-budget.md ← budgets chiffrés
7. docs/phase-0-questions.md  ← ce qui est tranché et ce qui reste ouvert
8. docs/phase-1-log.md        ← journal de la Phase 1
9. docs/phase-2-log.md        ← journal de la Phase 2
10. docs/phase-3-log.md       ← journal de la Phase 3 : ce que l'exécution a renversé, dette tracée
11. docs/phase-4-log.md       ← journal de la Phase 4, CLOSE. Long, et c'est voulu : §13 à §23
                                 portent les défauts déjà livrés qu'elle a trouvés, les arbitrages
                                 tranchés, et ce que chaque tâche refuse d'affirmer.
12. docs/phase-5-log.md       ← journal de la Phase 5, CLOSE. §10 porte le bilan et le seul relevé
                                 comparatif de Core Web Vitals du projet.
12bis. docs/carte-mere.md     ← ⭐⭐⭐ LA CARTE MÈRE, la scène en production : conception (D14), génération
                                 par `make board` (§12), mesures (§11, §12.5).
12ter. docs/nexus-prototype.md ← NEXUS, la scène retirée le 2026-10-31 : historique, mais §6 (l'enquête
                                 de performance) reste la meilleure lecture sur la mesure de la scène.
13. docs/phase-6-log.md       ← journal de la phase CLOSE. §3 porte les arbitrages
                                 d'ouverture, §5 l'ordre de travail et ses deux écarts assumés.
14. deploy/README.md          ← exploitation réelle du serveur : déploiement, rollback, journaux,
                                 checklist de mise en ligne (§8) et vérification publique (§9)
15. content/README.md         ← règles d'écriture du contenu, et deux réserves à corriger

Les Phases 0 à 4 sont TERMINÉES et validées. Ne les refais pas, ne les rediscute pas.

## État

### Reprise du 14 décembre 2026

La refonte éditoriale FR/EN est décrite dans docs/REFONTE-EDITORIALE-VALIDATION.md.
L’accueil et Person partagent le métier. Le PDF est disponible dès l’accueil et l’envoi par
e-mail reste sur Contact. Les études de cas se trouvent dans achievements de l’expérience
ASKOR. Maintenir highlights[0] en parallèle pour la description SEO. Le champ featured
donne la priorité à cette expérience dans la liste et le parcours suivant.
Les domaines de lecture des compétences sont indépendants des cinq familles de la carte.

Phases 0 à 4 : **DONE** — le jalon T1 est atteint, le portfolio documentaire est en ligne,
supervisé, avec une checklist de mise en ligne et un rollback rejoué.
**Phase 5 (Fondation Three.js) : CLOSE**, 10 tâches sur 10 — P5-10 close le 2026-10-23 avec #58.
**Phase 6 (Navigation spatiale) : CLOSE** le 2026-10-27, 12 tâches sur 12 — `phase-6-log.md` §11
et §12.
**Phase 7 (Interfaces de lecture)** : **toutes les tâches livrées** (P7-03 à P7-08, P7-01/02 abandonnées) ;
**CLOSE le 2026-10-29** — critère CWV mesuré (`performance-budget.md` §6.4) et tenu par
arbitrage **D13** ; l'écart de LCP mobile introduit par #58 s'est révélé un artefact de Lantern
(**P11-11**, `performance-budget.md` §6.5).
**Phase 8** : ⭐⭐ **D14 (2026-10-29) — la carte mère remplace la composition NEXUS** :
[`carte-mere.md`](./carte-mere.md), trois plans, **tous livrés** : P8-13 contenu (#84), P8-14 plan de carte (#85),
P8-15 génération et rendu (#86, 2026-10-31). ⭐⭐ **La carte mère est en production depuis le 2026-10-31** :
`make board` régénère `src/scene/generated/board-plan.<locale>.json` depuis les MDX (une liaison perdue
fait échouer la commande, donc le build), et la scène ne fait que le dessiner. NEXUS est retiré.
⚠️ **Ce qui suit sur NEXUS est historique** (en production du 2026-10-23 au 2026-10-31, #58, `854d1fe`) — D11 : le bureau 3D est
remplacé par un noyau numérique et trois univers, avec navigation hybride et `ReadingPanel` en verre
lumineux. Pour l'historique, `docs/nexus-prototype.md` §6 (enquête de performance). Les Phases 7 à 9 sont réorientées dans la roadmap.
### Reprise du 2026-12-11

- **P8-25 validée par l’utilisateur** sur les captures ordinateur (1 440 px) et mobile (393 px),
  y compris Formation / Education et les libellés FR/EN de « En bref ». La 404 a dépassé le délai
  du serveur de développement et ne figure pas dans les captures.
- **#174 déployée** (`37ac149`) : carte visible sur les fiches dès 60rem et frise de la section
  Expériences recadrée sans bande vide en haut.
- Branche tampon locale `integration/validation-portfolio` : validation visuelle consignée.
  Quatre vues mesurées sur RTX 5050 Laptop et quatre relevés locaux de Core Web Vitals sur le
  site déployé (accueil et fiche expérience Augure, ordinateur et mobile émulé). Restent la
  couverture Safari et GPU intégré et les données de terrain agrégées, puis la finalisation de
  l’envoi du CV.
- **P10-10 et P10-17 traités sur la branche tampon** : cinq scénarios Chromium sans JavaScript via
  `make e2e-resume`, avec expéditeur console. Le plafond de 20 sur 24 h bloque la demande suivante
  et le PDF reste accessible. L’utilisateur confirme la réception du PDF anglais en production
  et le bon fonctionnement des liens GitHub et LinkedIn dans la signature. Cloudflare Access
  a été levé par l’utilisateur : `/fr/contact` et `/en/contact` renvoient HTTP 200 sans
  authentification ni redirection.
- **Indexation de Contact préparée sur la branche tampon** : sitemap FR/EN, URL canoniques et
  alternatives de langue. Les pages d’issue `?envoi=…` restent hors index. Les liens « Recevoir
  le CV » donnent déjà accès à Contact. Restent la CI de la branche et le déploiement.

### Reprise du 2026-12-10

**Intégré à `main`**

- #161 aligne les contenus FR et EN sur les CV et les dépôts GitHub. Les deux PDF du CV ont été mis à jour.
- #162 corrige le débordement des chiffres clés de l'accueil et ajoute un test E2E qui vérifie
  qu'ils restent dans leurs tuiles.
- #168 et #170 terminent et documentent la migration de l'origine vers Cloudflare Tunnel. Caddy sert
  en HTTP sur le réseau Docker et `cloudflared` transporte le trafic. Voir `deploy/README.md` §6.4.
- #169 met à jour Node.js vers 24.24.0.

**Bloc Formation (#171, fusionné)**

- La page Expériences affiche sous les postes les deux diplômes de l'École ENI (2022 et 2021),
  dans un bloc « Formation » en français et « Education » en anglais.
- La liste des diplômes est nommée par son titre. Le test E2E des expériences compte les postes
  séparément. Un test de composant couvre les titres, la liste et le balisage des années.
- Rendu validé par l’utilisateur le 2026-12-11.

### ⭐⭐⭐ Reprise du 2026-12-08 : refonte étendue à tout le site, D16, nouvelle machine

**Machine** : le dépôt est maintenant sur `/home/debian/projects/portfolio` (Debian), sous **Docker
rootless** — `.env` porte `HOST_UID=0` / `HOST_GID=0` (#154). Push et pull par HTTPS avec le jeton de
`gh` : `git -c credential.helper= -c credential.helper='!gh auth git-credential' push -u
https://github.com/aurelienFeignon/portfolio.git <branche>`. Fusion : `gh pr merge N --squash
--delete-branch --match-head-commit <sha>`, puis suivre le run de `main` (5 jobs, déploiement compris).
La pile augure, le pilote K2 et le journal des plages ne concernent PAS cette machine.
⚠️ Échecs **locaux seulement**, connus : test `chmod` de `file-rate-limiter` (rootless ignore le
chmod) ; sur le serveur de dev, cibles tactiles ×2 (bouton Next Dev Tools) et `meta robots` dupliqué
de la 404 (échoue aussi sur `main`). La CI, elle, est verte.

**Fusionné et déployé le 2026-12-08** (production à jour, les 5 jobs verts à chaque fois) :
- #154 à #156 : `HOST_UID/GID` rootless ; garde d'isolation de la scène compatible maps indexées
  (Next 16.5) ; `cross-spawn` / `source-map-js` rafraîchis (audit `--prod` propre). Renovate #150, #152.
- **#157 — D16 / P8-26 : aucune carte 3D sur téléphone** (palier `none` sous 60rem, sans sonde WebGL ;
  la scène est CACHÉE et non démontée quand la fenêtre rétrécit — démonter perd le contexte WebGL).
- **#158 / #159 — P8-27 : toutes les pages au style de l'accueil.** Sections : variante `stage` de
  `ReadingPanel` (contenu sur le fond, carte dans un cadre fixe à droite) ; fiches projet ET expérience
  sur le modèle `Augure` (variante `reading`, colonne latérale : carte dans son cadre, « En bref »,
  fiche suivante) ; contact, confidentialité, 404 : pages de lecture sans carte. La scène n'est visible
  QUE dans un `[data-scene-frame]` mesuré (`scene-mount.tsx`).
- **#160** (`376086a`) : liens externes en
  nouvel onglet (`externalLink()`, `_blank` + `noopener`, garde E2E sur tout le sitemap) ; **sélecteur de
  langue du bas des pages retiré** (doublon de « FR EN » de l'en-tête — choix de l'utilisateur : depuis
  une fiche, changer de langue mène à la SECTION traduite).

▶️ **À faire / à proposer** :
1. Renovate : **#151 (Next 16.5)** attend un rebase de Renovate — accord de l'utilisateur pour la fusionner
   dès sa CI verte ; #149 (Playwright 1.65.2) attend l'image Docker correspondante.
2. Proposés, non engagés : test `chmod` compatible rootless ; audit des dépendances de dev (11
   alertes) ; `lockFileMaintenance` Renovate.
3. Toujours ouverts : P8-05, P8-11, P8-24 et la Phase 10 (voir la reprise du 2026-12-11).

⭐ Règle permanente : avant chaque push, `/code-review`, `/security-review` et `/simplify`. La fusion
se fait toujours à la demande de l'utilisateur.

### ⭐⭐ Reprise du 2026-12-04 : refonte du design, D15

**D15 (2026-12-04)** : la refonte suit les maquettes Claude Design (dossier de passation hors dépôt,
`~/portfolio-passation-claude-code/`). **La scène 3D reste** et adopte le nouveau langage visuel
(option b) : `phase-0-questions.md` D15, `carte-mere.md` §13, ADR-0010 amendé. Tâches **P8-16 à
P8-24** de la roadmap, une PR par tâche. « Senior » sort du site ; les chiffres clés (5 ans, +1 000
utilisateurs Askor, 27 outils, ~3 000 tests) sont confirmés par l'utilisateur ; le bouton CV mène à
`/[locale]/contact`.

**État au 2026-12-06** : P8-16 à P8-23 en production (#135 à #142, une PR par tâche). P8-24 :
bundle, polices et Lighthouse de la CI relevés (`performance-budget.md` §4.6 : performance de
labo inchangée par la refonte), le chunk 3D relevé par la CI. ⚠️ Restent **à faire par
l'utilisateur** : Core Web Vitals du site réel (production derrière Cloudflare Access), GPU sur un
vrai appareil (`?debug=scene`). ⚠️ Une comparaison avec les maquettes (captures CI du 2026-12-06,
branche `chore/comparaison-maquettes`) a montré des écarts nets : roadmap **P8-25** (accueil sur
ordinateur fait en #145, rendu ensuite validé le 2026-12-11, avec la fiche Augure et l’accueil mobile).
**Hypothèses de la refonte à valider** (roadmap, lignes P8-18 à P8-23) : nuances ambre des familles
de compétences sur rendu réel ; textes anglais de la colonne latérale ; mini-carte SVG non reprise ;
le lien de langue de l'en-tête mène au même endroit, pas à la même page ; démarrage par allumage
plutôt que la séquence contour → pistes → processeurs ; transition carte → titre seulement sans la
scène. Les autres fiches attendent leur texte (D15).

### Reprise du 2026-12-01 : P10-07 en production, CV reçu en boîte de réception

**#120 (P10-07 + P10-16) fusionnée et déployée le 2026-12-01**, sur feu vert de `mma-c06-pilote`
(donné avec l'autorisation explicite du responsable, consigné dans
`~/mma-nocturne/COORDINATION-JOURNAL-PLAGES.md`) : branche mise à jour avec #121 et #122, CI de la PR
verte, fusion en squash à 10:26 UTC (`a852862`), les cinq jobs de `main` verts, déploiement terminé à
10:37 UTC. La production sert **`a852862`** ; ligne de démarrage
`[resume] expéditeur : mailjet ; plafond global : fichier`.

⭐ **Condition posée par le pilote, à reprendre à chaque déploiement** : le VPS héberge aussi la collecte
de secours d'Augure (projet compose `augure-secours`, `/srv/augure-secours/`). Vérifié en lecture
le 01/12 : `deploy.sh` (identique au dépôt) ne fait que `pull web` puis `up -d web` sur le seul projet
`portfolio`, sans `up` global, ni `down`, ni `prune`. Tout geste manuel se limite à
`docker compose up -d --force-recreate web`.

**Premier envoi réel, le 2026-12-01 vers 11:02 UTC, depuis `/fr/contact`** : reçu en boîte de
réception Gmail, expéditeur `cv@aurelienfeignon.com`, PDF joint, texte conforme.
`resume-data/plafond.json` existe (`1000:1000`, un envoi compté, limite 20) et survit à la recréation
du conteneur.

⛔ **Défaut trouvé par cet envoi, corrigé** : les deux liens sous la signature valaient encore les
gabarits `https://github.com/<ton compte>` et `https://www.linkedin.com/in/<ton profil>` dans
`/srv/portfolio/.env`. Ni le code ni le démarrage ne pouvaient le voir : ce sont des URL valides.
Corrigés à 11:05 UTC (sauvegarde `.env.avant-signature-20261201`), puis `--force-recreate web`.
⭐ L'adresse LinkedIn a changé : **`https://www.linkedin.com/in/aurelien-feignon/`** (donnée par
l'utilisateur). La même PR que ce fichier corrige `src/seo/profiles.ts` (`sameAs` des données
structurées), qui portait encore l'ancienne. Les deux sources (code et `.env`) désignent les mêmes
profils : changer l'une impose de changer l'autre.

▶️ **Reste à vérifier** :
- **Réception depuis `/en/contact` et liens de signature** : confirmés par l’utilisateur le 2026-12-11.
- Vérification distincte : `sameAs` servi avec la nouvelle adresse LinkedIn.

À cette date, `/[locale]/contact` était derrière Cloudflare Access. La protection a depuis été
levée, voir la reprise du 2026-12-11.

Reste de la Phase 10 : voir `roadmap.md`, ligne de la Phase 10 et tableau de ses tâches (la seule
liste tenue à jour).

⭐ Pour toute PR de ce dépôt, l'utilisateur exige `/code-review`, puis `/security-review` (la
commande elle-même : un crochet bloque l'ouverture de la PR sinon), puis `/simplify`. ⛔ Le 26/11,
le serveur de développement n'a pas démarré (DNS du conteneur `EAI_AGAIN` vers le registre npm).
⚠️ Toute fusion ou tout geste sur le VPS se fait sur feu vert du pilote du jour (`ListAgents`), consigné
au journal des plages.

### Reprise du 2026-11-26 : P10-06 en production, P10-07 préparée (#120, fusionnée le 01/12)

**Fusionné et déployé le 2026-11-26**, les cinq jobs de `main` verts à chaque fois, sur feu vert du
pilote K2 `augure-dev-40` : #116 (ce fichier), #117, #118, puis **#119 — P10-06** ; la production
sert **`91e00df`** :

- `/[locale]/contact` : formulaire **sans JavaScript**, Server Action en Post-Redirect-Get (303,
  seule l'issue `?envoi=` voyage dans l'URL) ; hors navigation, hors sitemap, `noindex`.
- **Seule page rendue à la demande**, exception **nommée** dans `src/routing/on-demand.ts`
  (`listed: false` ⇒ hors sitemap ; P10-07 validée, passer à `true`) et confrontée au build dans
  les deux sens par `check-static-rendering`. Zone ESLint : la page et les layouts qu'elle traverse
  ne lisent jamais `src/content` ; noms de la carte mère gravés par `make board`
  (`board-labels.<locale>.json`). ⛔ Correction : `content/` **est** dans l'image (traceur de Next,
  `phase-4-log.md` §20.8) — l'invariant tient par le gate et la zone, pas par son absence.
- Parcours `requestResume` : IP (3/h, 5/24 h, IPv6 par /64) → plafond global (20/j) → adresse
  (2/24 h) → envoi ; robot et adresse limitée répondus comme un succès.
- En production aujourd'hui, le formulaire répond **« indisponible »** : pas d'expéditeur avant #120.

**#120 — P10-07 + P10-16** (fusionnée le 2026-12-01, voir ci-dessus) :

- `MailjetResumeSender` (Send v3.1, `fetch` natif, délai d'expiration, `success` explicite exigé).
  Sujet et corps dans les dictionnaires (`resumeEmail`, **texte validé par l'utilisateur le
  2026-11-26**), PDF de la locale joint, liens GitHub et LinkedIn sous la signature.
- ⭐ **Décision de l'utilisateur : TOUTE la configuration passe par le `.env`**, rien en dur, rien
  dans l'image : `MAILJET_API_KEY`, `MAILJET_SECRET_KEY` (sous-compte `portfolio`),
  `RESUME_SENDER_EMAIL`, `RESUME_SENDER_NAME`, `RESUME_SEND_TIMEOUT_MS`,
  `RESUME_SIGNATURE_GITHUB_URL`, `RESUME_SIGNATURE_LINKEDIN_URL` (les sept obligatoires), et
  `RESUME_DAILY_CAP_FILE`. Le sujet et le corps restent dans le code, dans les dictionnaires.
- `planResume(env)` décide ; au démarrage, `src/instrumentation.ts` écrit **une** ligne :
  `[resume] expéditeur : mailjet|console|aucun (en défaut : …) ; plafond global : fichier|mémoire|aucun`.
- `RateLimiter.release` : refus **certain** (`ResumeRefusedError`) ⇒ créneaux de l'adresse et du
  plafond rendus ; panne ambiguë (délai dépassé) ⇒ gardés.
- `deploy/portfolio.compose.yml` gagne le volume `./resume-data:/data/resume` (uid 1000).

Geste VPS fait par l'utilisateur le 2026-11-26 (`.env`, compose, `resume-data/`), sauvegardes
`.env.avant-p10-07` et `docker-compose.yml.avant-p10-07` sur le VPS (retour arrière : les restaurer
puis `--force-recreate web`, et/ou `SSH_ORIGINAL_COMMAND="rollback" /srv/portfolio/deploy.sh`).

### Reprise du 2026-11-25 : Phase 10 engagée — tout fusionné le 2026-11-26

- **#117** — P10-11, P10-13, P10-14 (documentation) :
  - P10-11 : `make check-dns` vert ; domaine `Active`, SPF/DKIM OK chez Mailjet ; offre
    **gratuite**, chiffres dans l'ADR-0006 ; plafond de 20/jour conservé.
  - P10-13 : **sous-compte Mailjet `portfolio`** (inclus dans l'offre gratuite), seul porteur de
    `aurelienfeignon.com` (retiré du compte principal, aucun changement DNS) ; expéditeur
    **`cv@aurelienfeignon.com`**, déclaré, type Transactionnel. Aucune limite par clé : le
    cloisonnement du **quota** d'Augure n'est **pas établi**, le plafond du code reste la protection.
  - P10-14 : test reçu en boîte de réception sur Gmail et Outlook, **SPF, DKIM, DMARC PASS**,
    0 rejet. ⭐ DMARC ne passe **que par le DKIM** (SPF non aligné chez Mailjet). ⚠️ La réception
    du **CV réel** reste à faire après P10-07.
- **#118** — P10-01 à P10-05 (code, `src/features/resume/`, 68 tests, 100 % de couverture) :
  interfaces, faux et console (refusée en production), `parseResumeRequest` (Zod, honeypot
  `comment`, time-trap 3 s, adresse en minuscules), `MemoryRateLimiter` et `FileRateLimiter`
  (plafond persisté, écriture durable, stockage en échec ⇒ refus signalé), décision commune
  `sliding-window.ts`. Les deux revues ont trouvé **16 défauts réels** sur du code vert, tous traités.
  - ⚠️ P10-05 : **le volume** (dans `deploy/`, inscriptible par `node`) reste au câblage — geste VPS.
  - ⭐ **Décisions de P10-06, prises par l'utilisateur** et consignées dans la roadmap : page
    `/[locale]/contact` **rendue à la demande** (seule exception à `check-static-rendering`, à
    nommer et tester ; ADR-0006 et `architecture.md` à amender), **hors navigation et hors
    sitemap** jusqu'à P10-07 et la réception réelle du CV.

Le 2026-11-25, le pilote K2 de l'époque (`augure-dev-f6`) avait gelé toute fusion jusqu'au 27/11 ;
le pilote du 26 (`augure-dev-40`) a donné une exception le 26 au matin pour #116 à #119.

**Tout ce qui suit est fusionné sur `main` et déployé**, les cinq jobs verts à chaque fois —
publication GHCR et déploiement VPS compris.

### Reprise précédente — 2026-11-17

Session « PR Renovate puis repasse mobile », **close et déployée** : la production sert
`59c0db9` (#109), révision servie au premier tir, les cinq jobs de `main` verts.

- **Renovate** : #101 (devDependencies) et #102 (three 0.187, rebasée à la main après #101 :
  verrou régénéré par pnpm 11.28.11) fusionnées et déployées. **#107** (Playwright 1.65.1) :
  Renovate avait monté le client SANS l'image des services e2e, que le groupe « playwright »
  devait emporter — le job `versions de référence` refusait l'écart. Image `v1.65.1-noble`
  ajoutée à la main (condensat de l'index multi-arch), fusionnée et déployée. ⚠️ À surveiller
  au prochain passage : si Renovate sépare encore client et image, chercher la cause (âge
  minimal du preset commun et image MCR sans horodatage — hypothèse non vérifiée).
- **#108** (`eslint-import-resolver-typescript` 4.x) **laissée ouverte à la demande de
  l'utilisateur** : `eslint-config-next` 16.4.3 épingle la 3.10.1, pnpm installe alors deux
  instances d'`eslint-plugin-import` et ESLint refuse `Cannot redefine plugin "import"`.
  Ne pas la fusionner ; elle redeviendra possible quand Next passera en 4.x.
- **#109 — repasse mobile P8-05**, sur capture Xiaomi 14T Pro (`carte-mere.md` §12.7) :
  chaque vue se cadre dans la zone LIBRE réelle (`board-render/cameras.ts`, `fitFov` retiré),
  visée équilibrée en perspective, marge dans l'image, recadrage sans transition quand seule la
  zone change (`retarget`) ; format du plan en **version 2** sans `cameras` ; cartes sombres à
  fine bordure cyan, badges monospace ; en-tête sur une ligne sous 30rem (monogramme « AF ») ;
  bande de scène `min(42svh, 78vw)`.
- La mise à jour du prompt du 2026-11-11, jamais poussée, est entrée avec #109.

⏳ **À vérifier à la reprise** :
1. Le retour de l'utilisateur sur son téléphone, sur le rendu de #109 (voir la mission).
2. `/srv/portfolio/deploy.log` sur le VPS : le premier déploiement mené par le nouveau
   `deploy.sh` devait l'écrire (point ouvert depuis le 2026-11-11, non vérifiable depuis ici).
3. ✅ Soldé le 2026-11-17 : la sonde planifiée tire bien (dernier tir vert à 11:11 UTC).

### Reprise du 2026-11-11

Session « dettes ouvertes » (#104, #105), close et déployée : healthcheck de dev, `deploy.sh`
durci et installé sur le VPS, déploiement manquant visible (`X-Source-Revision`), CI sans `apt`.
Détail dans « Points encore ouverts » et l'historique de `main`.

### ⛔⛔ Ce qui fait foi pour juger d'un déploiement

**Le site est volontairement FERMÉ au public**, derrière Cloudflare Access (OTP par e-mail), et le
restera tant que le portfolio n'est pas terminé. **Une requête anonyme reçoit une 302 vers
`cloudflareaccess.com` : ce n'est PAS une panne**, et cela y ressemble beaucoup. Ce qui fait foi est
la conclusion du workflow — les cinq jobs, publication GHCR et déploiement VPS compris :

```bash
gh run list --branch main --workflow ci.yml --limit 1
```

⭐ Les cinq jobs ne sont verts que sur un run **`push` sur `main`** : sur une PR, `publier sur GHCR`
et `déployer sur le VPS` sont **`skipped`** par construction (`deploy/README.md` §8.1).

⭐ **P4-16 a été faite dans une fenêtre ouverte exprès** : Access levé le 2026-08-20 le temps de la
mesure, puis refermé le jour même à la demande de l'exploitant. Les relevés sont en
`deploy/README.md` §9 — 14 URL sans écart, Lighthouse contre le site réel. ⛔ Ne redemande pas cette
levée sans raison : elle rend le portfolio publiquement visible, et c'est une décision de mise en
ligne, pas une étape technique. `make check-public-seo` échoue en **nommant** la fermeture, ce qui
n'est pas un défaut.

⭐ **Une exception depuis P4-14** : `/robots.txt` porte une application Access en **Bypass**, pour que
la sonde atteigne l'origine (`deploy/README.md` §7.2). C'est le seul chemin public — vérifié URL par
URL, tout le reste rend toujours 302.

### Ce que le site coûte aujourd'hui

| Relevé | Valeur | Seuil |
|---|---|---|
| Chunk 3D, socle partagé, JS par route | chiffres courants en **un seul endroit** : [`performance-budget.md`](./performance-budget.md) §4.6 (après la refonte D15 ; le chunk 3D est relevé par la CI à chaque build) | — |
| Image de production | **281 Mo** | cible 250 · bloquant 400 |
| Tests | **1380** verts (2026-11-17, après #109) ; couverture de `src/scene/state` : **100 %** sur les quatre axes (2026-10-31, après le retrait de NEXUS et de `closeUp`). Le chiffre global du dépôt n'a pas été relevé | ≥ 80 % |
| E2E | **185** sur 5 profils (2026-11-17, rejoué après #109 ; relevé précédent 2026-11-02, contre l'image de production ; `panel-during-transition` et `content-once` échouent parfois sous la charge de la suite complète, verts en isolé) | — |
| **Ce que le GPU rend** | carte mère, **les quatre vues**, 2026-11-02 (RTX 5050 Laptop) : **19** draw calls · **28 658** triangles · 11 programmes, identiques d'une vue à l'autre (la carte est dessinée entière) ; premier relevé mobile le 2026-11-03, voir `carte-mere.md` §12.5 | ≤ 60 / ≤ 150 000 |
| **TBT de la scène** (panneau `?debug=scene`, Accueil, production) | **0 ms** sur les quatre vues, 0 tâche longue, 1re image 416 à 495 ms (2026-11-02, après #95 ; 185 ms avant) | — |

Les anciens relevés de bundle et du bureau 3D sont conservés dans `phase-5-log.md` et
`performance-budget.md`. Pour comparer des versions, vérifier la date, la scène et la méthode
(notamment la somme des chunks 3D depuis la séparation du panneau de diagnostic).

⛔ **Le profil `no-js` n'est plus vrai *par construction*** : il l'est **par vérification**. Les
frontières d'erreur sont des composants client, et c'est tout le JavaScript applicatif du site.

⚠️ **Le site dépend d'un drapeau expérimental** : `experimental.globalNotFound` (Next 16.3) pose le
plancher qui donne un `lang` aux voies que le proxy n'atteint pas. Sa stabilisation — ou son retrait —
est un déclencheur de réexamen ; un parcours garde l'effet, donc le retrait se verrait.

### ⭐⭐⭐ Les sept leçons que la Phase 4 a payées, et qui valent pour la suite

Le détail est dans `phase-4-log.md` — ici, seulement ce qui se transporte.

1. **Une affirmation sur le monde que rien ne confronte au monde finit fausse.** Les six défauts déjà
   livrés qu'a trouvés cette phase ont tous cette forme : une liste d'exceptions écrite
   d'imagination, une heuristique de forme là où seul le disque sait, une base d'URL non déclarée,
   un composant sans style qu'aucun garde ne mesurait.
2. **Lis la sortie des outils.** Deux des pires défauts y étaient écrits en toutes lettres — un
   avertissement `metadataBase` au build, un rapport de couverture qui nommait ses fichiers.
3. **Un nombre recopié et jamais remesuré finit par décider seul**, et **une liste écrite de mémoire
   vieillit plus vite qu'un nombre**. Remesure les deux.
4. **Un test neuf doit être vu rouge avant d'être cru** — et un harnais de mutation qui ne vérifie
   pas que le build a réussi déclare « survivant » ce qu'il n'a jamais exécuté. ⭐ Une mutation peut
   aussi survivre **à bon droit** : interroge la mutation avant le test.
5. **Un garde ne couvre que la dimension qu'on lui a donnée.** Un audit d'accessibilité ne voit que
   les pages qu'on lui nomme ; un `Record<Type, …>` ne voit pas le disque ; un garde qui lit du texte
   source lit **tout** le texte source, commentaires compris. Dérive le périmètre, ne l'énumère pas.
6. **`/code-review` puis `/simplify` avant chaque push, sans exception.** Sur les six dernières
   tâches ils ont trouvé **plus de trente défauts réels** sur du code dont tous les gates étaient
   verts — dont plusieurs régressions introduites par la tâche même qui les corrigeait. En P4-14, la
   revue a posé la question qui a produit la leçon 7.
7. **Un intermédiaire change ce qu'un code de retour SIGNIFIE** (P4-14). Conteneur de production
   arrêté, `/robots.txt` rend **200 quand même** : Cloudflare compose la réponse à sa périphérie. Un
   contrôle jugé sur le statut aurait été vert sur un site éteint. Dès qu'un CDN, un proxy ou un
   cache peut répondre à la place de l'origine, juge sur quelque chose que **seule l'origine** peut
   produire.

## Décisions déjà prises — ne pas les rejouer

ADR-0001  Markdown/MDX = source de vérité unique, Content Layer pur TS validé par Zod
ADR-0002  Le routeur Next.js est la source de vérité de la navigation ; la scène suit l'URL
          **amendé le 2026-08-26 (P6-03)** : `getRouteForScreen` prend un `SceneFocus`, les quatre
          états — restreinte aux trois écrans, elle ouvrait une seconde porte
ADR-0003  Three.js = enrichissement progressif, 4 paliers de capacité
ADR-0004  Contenu des écrans = DOM superposé, instance unique déplacée par portail React
ADR-0005  i18n sans bibliothèque, dictionnaires TS, contenu localisé par fichier
ADR-0006  CV : Server Action + Mailjet (API Send v3.1 via fetch natif, ZÉRO dépendance)
ADR-0007  Environnement de développement 100 % dockerisé
ADR-0008  Auto-hébergement VPS — **amendé le 2026-08-14** : `SITE_URL` est un argument de build
ADR-0009  Compilation MDX par @mdx-js/mdx appelé directement (next-mdx-remote = repli désigné)
ADR-0010  CSS Modules + tokens en variables CSS (P4-01) — décidé sur une exécution
          **amendé le 2026-12-04 (D15)** : tokens des maquettes, accent par section, polices hébergées
ADR-0016  `three` + React Three Fiber + drei, **drei importé composant par composant** (P5-02)

⭐ Le saut de 0010 à 0016 est délibéré : 0011 à 0015 sont **réservés** à des décisions déjà
planifiées, dont l'une est nommée par la tâche P8-01. Un numéro réservé ne se reprend pas.

Si une de ces décisions doit changer : signale-le, explique pourquoi, identifie les conséquences,
mets l'ADR à jour et ajoute une ligne au journal des révisions. Jamais de changement silencieux.

## Règles de travail non négociables

- Ordre d'arbitrage en cas de conflit :
  accessibilité > indexabilité > performance du contenu > richesse de la scène 3D
- Node.js N'EST PAS installé sur l'hôte, et c'est voulu (ADR-0007). Tout passe par Docker.
  Toute commande que tu proposes doit être exécutable en conteneur (`make ...`).
- Une tâche n'est DONE que si : implémentation finie, code typé, tests pertinents ajoutés et
  verts, lint vert, zéro erreur TypeScript, doc à jour, critères d'acceptation satisfaits,
  aucune dette introduite silencieusement.
- Petits incréments : une tâche → implémentation → test → validation.
- Ne jamais supprimer ni affaiblir un test pour verdir la suite sans justification fonctionnelle.
- **Un test ne nomme jamais une entité de `content/`** : le contenu m'appartient et changera. Un E2E
  qui codait `/fr/projects/augure` en dur a cassé le jour où Augure est devenu une expérience ; il
  déduit désormais son entité du sitemap. Les tests unitaires, eux, lisent des fixtures — jamais
  `content/`, et un garde-fou permanent le vérifie.
- Les identifiants de tâches (P1-01…) sont stables et ne sont JAMAIS réutilisés.
- Aucune dépendance structurante sans justifier : problème / pourquoi adaptée / alternatives /
  pourquoi préférée. Écris-le dans un ADR si la décision est structurante.
- **Avant CHAQUE PR : `/code-review`, puis `/security-review`, puis `/simplify`**, et traite les
  retours avant de pousser, pas après. Un crochet de session refuse l'ouverture de la PR tant que
  les trois n'ont pas été faits. Sur la Phase 3, ce rituel a trouvé cinq défauts réels et un trou de vérification que
  personne n'avait identifié.
- **Heures de publication** : je travaille pour mon employeur 9h-12h30 et 14h-17h30 (heure de Paris),
  et le dépôt est public. Dans ces créneaux, commite localement mais **demande avant de pousser**.
  En dehors, pousse et ouvre les PR sans demander. La **fusion**, elle, se demande toujours : elle
  déclenche un déploiement en production.
- Mets à jour docs/roadmap.md (statuts) au fil de l'eau, pas à la fin.
- Documentation et échanges en français ; identifiants, code et noms de fichiers en anglais.

## Ta mission cette session

**Priorité convenue le 2026-11-17 : clore la Phase 8.** La repasse mobile (#109) est en
production ; il manque le retour de l'utilisateur sur son téléphone, le relevé P8-11 et trois
arbitrages, puis le bilan de clôture. Aucune validation visuelle ni clôture mobile ne doit être
anticipée : c'est l'utilisateur qui valide.

### Acquis — ne pas refaire

- Carte mère livrée : P8-13 (#84), P8-14 (#85), P8-15 (#86).
- P8-08 **DONE** : contrastes corrigés et gardés par test (#93, `carte-mere.md` §9).
- Tâche longue de l'accueil soldée sur le bureau mesuré : #94 corrige la précompilation d'une
  scène vide, sans gain mesuré ; #95 étale la première lecture des programmes. Le relevé après
  déploiement (#96) confirme le résultat sur la machine de l'utilisateur (`carte-mere.md` §12.5).
- P8-10 : cible de draw calls tenue par construction et confirmée sur ce bureau ; pas
  d'optimisation supplémentaire justifiée sur cet appareil. P8-11 reste ouverte pour les appareils
  non couverts. Le banc SwiftShader ne permet pas d'affirmer un gain sur un GPU réel.

### Environnement de développement

Sur la machine actuelle, `make up-d` sert `http://localhost:3000/fr`. Arrêter le serveur avec
`make down` après usage. Voir la reprise du 2026-12-08 pour la configuration Docker rootless.

Sur l'ancienne machine (`/opt/portfolio`), le port **3001** était tenu par
le Grafana de la pile augure : `make e2e-prod` échoue à recréer `portfolio-prod-web-1` sur ce port.
Contournement utilisé le 2026-11-17 — une surcharge jetable qui retire la publication du port
(les tests passent par `http://web:3000`, réseau interne) :
`docker compose -f docker-compose.prod.yml -f <surcharge> run --rm e2e`, la surcharge portant
`services: { web: { ports: !reset [] } }`. Captures mobiles : service `e2e` + script Playwright
jetable, viewport 393 × 852, `--use-angle=swiftshader`.

⛔⛔ **L'ancienne machine est l'hôte de la pile augure, et des campagnes de mesure (« K2 », chantier
MMA) y gèlent des plages** (novembre 2026, peut durer). **Avant tout conteneur, test, build, push
ou fusion** : lire `~/mma-nocturne/COORDINATION-PLAGES-GELEES-K2-2026-11.md`, et demander au
pilote K2 (session `augure-dev-*`, via `ListAgents`) ce qui est permis. Le 2026-11-25 : conteneurs
jusqu'à 17:45 UTC, Playwright avant 17:00, push autorisé (CI sur runners GitHub hébergés),
**aucune fusion ni geste sur le VPS** — son ntfy sert de canal au quitus K2. Chaque activité dans
une plage se **consigne** dans `~/mma-nocturne/COORDINATION-JOURNAL-PLAGES.md` (une ligne, UTC).
⚠️ Le crochet de garde MMA refuse un heredoc non protégé contenant `` ` `` ou `$(` : écrire `<<'EOF'`.

### Suite et conditions de clôture

**Ordre précisé par l'utilisateur le 2026-11-03 : terminer le contenu, puis faire une repasse
visuelle.** Le rendu sur Xiaomi 14T Pro sous Chrome ne lui convient pas vraiment. Ne pas
présenter P8-05 comme validée ni lancer la repasse avant la fin du contenu. Le travail de contenu engagé porte sur les expériences et les projets : PHP ajouté, Codex et OpenCode ajoutés aux outils aux côtés de Claude Code,
fiches Hephaistos 3D, Dedale et exploration NCM créées en français et en anglais, expériences
Askor/Augure et fiche portfolio enrichies. **Cet incrément de contenu est validé par
l'utilisateur le 2026-11-03**, avec les liens vers les dépôts publics et les compétences PHP,
Codex et OpenCode. Cela ne vaut pas validation du rendu visuel ni clôture de la Phase 8. NCM distingue le travail local du fork public ; Dedale est privé.
Les fiches rendent désormais `links.repository` avec un lien traduit vers GitHub lorsque
ce champ est renseigné : portfolio, Hephaistos 3D et fork NCM. Ne renseigner ce champ que pour
un dépôt public ; Dedale, Askor et Augure restent sans lien de code public.
Ne pas supposer que la Phase 10 (envoi du CV) équivaut à finaliser le contenu.

Direction visuelle retenue pour la future repasse : panneaux sombres à fine bordure cyan,
badge monospace et hiérarchie typographique inspirés de la référence fournie ; pas de CTA
dans ces blocs, la navigation étant déjà présente dans le header.

Les relevés GPU du 2026-11-02 et du téléphone précèdent cet enrichissement du contenu :
ils portent sur trois projets. La carte régénérée en porte six ; ne pas lui attribuer ces
anciens chiffres sans nouveau relevé.

1. **P8-05 — validation par l'utilisateur** du rendu de #109 sur son téléphone, en fenêtre
   privée. La repasse est faite (`carte-mere.md` §12.7) ; si le rendu ne convient toujours pas,
   recueillir CE qui gêne sur une capture avant de proposer quoi que ce soit.
2. **P8-11 — relevé sur téléphone réel**, APRÈS la validation, sur le rendu déployé. Le relevé
   du 2026-11-03 (`carte-mere.md` §12.5) précède l'enrichissement du contenu (6 projets) et la
   repasse : il ne vaut plus pour la version servie. Avec `?debug=scene`, nouvelle fenêtre
   privée : modèle, système, navigateur et sa version, URL ; à l'accueil le palier, la première
   image, les tâches longues/TBT, appels, triangles, programmes ; puis Expériences, Projets,
   Compétences et une fiche — chargement, saccades, lisibilité, navigation. Une valeur absente
   du panneau est **non disponible**, jamais zéro. Consigner dans `carte-mere.md` §12.5 ; un
   téléphone ne couvre ni Safari ni les GPU intégrés de bureau : le nommer.
3. **Arbitrages restants de `carte-mere.md` §12.6** : aspect des ponts, affinité des
   emplacements de processeurs, impulsions immobiles au palier `lite` (le vide sous Expériences
   est traité). Ne pas les trancher à sa place.
4. **Bilan de clôture** : corriger ce que les retours révèlent, vérifier les critères de sortie
   de la Phase 8 (budgets de `performance-budget.md` §5 tenus, journal de mesures complet,
   aucun objet sans justification, contrastes), puis mettre à jour ensemble roadmap, mesures et
   ce prompt. La Phase 8 reste **IN_PROGRESS** tant que ce bilan n'est pas établi.

**En parallèle, indépendant de la 3D : Phase 10 (envoi du CV).** P10-01 à P10-05, P10-11, P10-13
et P10-14 sont livrées (PR #117 et #118, voir « Dernière reprise »). **Suite : P10-06** (Server
Action + formulaire sans JavaScript), selon les deux décisions déjà prises — ne pas les reposer.
Puis P10-07 (`MailjetResumeSender`, refuse `ConsoleResumeSender` en production, câble le volume du
plafond), P10-16, P10-09, P10-08, P10-15, P10-18, P10-17, P10-10, et la réception du CV réel.

**Décision ultérieure — Phase 9 :** faire choisir à l'utilisateur la forme des destinations CV,
GitHub, LinkedIn et « à propos » dans la carte mère ; les objets du bureau et NEXUS sont retirés.

**Cloudflare Access (historique) :** la fermeture a été demandée par l'exploitant après la fenêtre de mesure
P4-16 (`deploy/README.md` §9). Ne pas reposer « voulu ou non ? » sur la seule base du constat
historique de 302 ; vérifier l'état actuel uniquement si la tâche l'exige. Toute ouverture publique
reste une décision de l'utilisateur.

Les détails des tâches closes et leurs leçons restent dans les journaux des Phases 4 à 6,
les ADR et `nexus-prototype.md` pour NEXUS. Les dettes actives sont regroupées dans « Points encore
ouverts » ci-dessous. Ne pas reprendre les anciennes missions de ces journaux comme des tâches actuelles.

## Décisions qui m'attendent

Format des réponses : « D2 = …, défaut partout ailleurs » suffit. Aucune ne bloque la suite.

⭐ **Ce bloc ne contient QUE des questions vivantes**, et c'est ce qui lui donne sa valeur. Les
décisions tranchées sont reportées dans `phase-0-questions.md` ; elles n'ont plus à être lues ici.
**Closes : D1, D3, D4, D7** (le 2026-08-16 pour les deux dernières), **D9 et D10** (le 2026-08-20),
**D11** (le 2026-08-25, « laisser » — `phase-5-log.md` §6.7), **D13** (le 2026-10-29, critère CWV
de la Phase 7 tenu), **D8** (le 2026-10-29 : les fiches projet Augure et Askor, #84), **D14** (le
2026-10-29, la carte mère). **D5 et D12 sont sans objet** depuis que le bureau est retiré (D11 de la
Phase 8, puis D14) : retirées du bloc.

**D2 🟠 — Relire les 43 niveaux de compétence (1 à 5).** *La seule qui ait un effet visible : les
niveaux **ne sont ni affichés ni publiés** tant que tu ne les as pas relus.* Les publier afficherait
comme un fait une auto-évaluation que personne n'a validée, et **deux gardes le tiennent** — le
contrat de `SkillGroup`, qui ne porte que `{ slug, name }`, et un parcours sur le JSON-LD.
→ *Dis-moi seulement ceux qui te paraissent faux. Dix compétences sont `featured` : TypeScript,
Python, Node.js, React, Next.js, PostgreSQL, Docker, microservices, architecture événementielle,
intégration de modèles de langage.*
✅ Arbitré le 2026-10-30 pour la carte mère : voir `carte-mere.md` §12.1 (puces de taille égale tant que D2 est ouverte, paramètre du générateur) et `phase-0-questions.md` (D2).

**D6 🟠 — Rendre le paquet GHCR public ?** *(a bloqué les déploiements du 2026-11-10 : jeton du VPS
refusé. **Jeton `read:packages` renouvelé par l'utilisateur le 2026-11-11** — il expirera de nouveau,
et le symptôme sera le même : `error from registry: denied` au pull, job `deploy` rouge, puis la
sonde en `DÉPLOIEMENT MANQUANT`. Le paquet reste privé, la question reste donc ouverte)* *(action manuelle, je n'ai pas les droits)* → *GitHub →
Packages → portfolio → Change visibility → Public. Puis sur le VPS : `docker logout ghcr.io && rm
/srv/portfolio/.ghcr-token`, et retirer le `docker login` de `deploy.sh`. Bénéfice : plus de PAT à
renouveler, donc plus de déploiement qui s'arrête un jour sans rapport apparent avec le code.*

## Contexte de planning

Objectif : portfolio documentaire EN LIGNE début septembre 2026 (tranche T1 = Phases 1 à 4 +
P4-13 à P4-16). La 3D vient après, par incréments, sur le site déjà en ligne.
Le chemin critique — la rédaction du contenu — est **levé** depuis le 2026-08-15.

## Points encore ouverts

⛔⛔ **Ce fichier a longtemps porté le tableau de mesures DEUX fois**, et les deux copies avaient
divergé — sous un titre qui disait « chiffres à jour, remesurés ». Il n'y en a plus qu'un, en tête.
**Remesure-le avant de t'y appuyer** : `make bundle`, `make check-image-size`, `make coverage`.

⛔⛔ **Le JS par route valait 7,3 Ko dans cinq documents, et il en mesure 8,2** (remesuré en P4-12,
sur un artefact identique à celui de `main` — cette branche ne touchait pas `src/`). Le budget n'est
pas en cause (cible 25, bloquant 40) ; le chiffre l'était. P4-07 et P4-08 l'avaient **mesuré**, puis
trois tâches ont écrit « inchangé » de suite. **D'où vient l'écart n'est pas établi** — le trancher
demanderait de rejouer `make bundle` sur trois commits.

⛔ **L'image dépasse la cible de 250 Mo depuis toujours**, et rien ne le disait avant que le gate ne
porte les deux paliers. `performance-budget.md` §7.1 tranche : ne rien changer, aucune image Node
officielle n'atteint 250 Mo.

**Dettes nommées, par ordre d'urgence :**

- ⚠️ **Le conteneur de développement FUIT — la fuite est BORNÉE depuis le 2026-09-24, pas corrigée.**
  Relevée le 2026-09-23 par la session qui instruisait la récidive NVMe du homeserver :
  `portfolio-web-1` tournait en `pnpm dev` **sans aucune limite mémoire**, et écrivait en continu
  dans le swap du SSD dont le contrôleur a gelé deux fois.
  ⚠️ **Non établi, et à ne pas affirmer** : que la fuite ait *causé* ces gels. Elle ajoute une charge
  d'écriture continue et inutile — c'est tout ce qui est démontré.

  ✅ **Fait et fusionné** (#52, 2026-09-24) : `mem_limit` **et** `memswap_limit` sur le service
  `web`. ⭐ **Les chiffres, le raisonnement et les contrôles vivent dans `docker-compose.yml`**, à
  l'endroit où la valeur est écrite — ne pas les recopier ici. Les portes de `make ci` qui passent
  par ce service (`lint`, `typecheck`, `coverage`, `bundle`) ont été rejouées **sous la borne** :
  les quatre sortent en 0.
  ⭐ Ce service n'est **que** l'environnement de développement : `docker-compose.prod.yml` est
  intact, et le site en ligne n'est pas concerné.

  ⛔ **Ce qui RESTE ouvert, et qu'une borne ne règle pas :**
  1. ✅ Remède d'attente appliqué le 2026-11-11 : `healthcheck` de dev à 30 s une fois sain
     (`start_interval` de 5 s au démarrage, pour ne pas ralentir `e2e`), ~290 Mo/jour au lieu de
     ~1,7 Go. ⚠️ **La cause racine reste ouverte** — qui retient les tampons de `next dev` (piste
     Next/Turbopack, à signaler en amont) : voir le commentaire du service `web`.
  2. **Ne pas le faire tourner en permanence** — `make up` à la demande, `make down` après. C'est une
     habitude à prendre, pas un correctif à écrire : l'étage `dev` porte `CMD ["pnpm", "dev"]`, donc
     le conteneur sert un serveur de développement tant qu'il vit, même quand personne ne développe.

- ✅ ~~La confrontation manifeste ↔ sitemap~~ — **faite en P4-07**, et autrement que prévu : les
  listes générées sont confrontées **aux pages réellement prégénérées**, pas au sitemap. Il y a trois
  énumérations, dont deux dérivées ; comparer deux dérivées produit un message qui accuse celle qui
  n'a pas tort. Le gate porte **six contrôles**, tous vus rouges.
- ✅ ~~Cinq fichiers non couverts~~ — **soldé en P4-10**, couverture 100 %.
- ⚠️ **`experimental.globalNotFound` est un drapeau expérimental** de Next 16.3, et le site en dépend
  depuis P4-10 pour que les voies hors du proxy déclarent leur langue. Sa stabilisation — ou son
  retrait — est un déclencheur de réexamen ; un parcours garde l'effet, donc le retrait se verrait.
- ⛔⛔ **Lighthouse est un critère de SORTIE de la Phase 4 que rien ne mesure** (relevé en P4-12) :
  « mobile ≥ 85 / a11y 100 / SEO 100 » n'apparaît que dans quatre documents, et aucun gate ne produit
  de score. C'est le défaut du seuil de 400 Mo que P4-05 avait découvert **en s'y référant**.
  **Arbitrage du 2026-08-16 : porté par P4-13 et P4-15**, la mesure se faisant contre le site
  déployé. La phase ne peut pas se déclarer close sans ce relevé.
- ✅ **`BreadcrumbList` confronté à la navigation visible le 2026-11-11** : même hiérarchie
  (site → section → fiche) que les retours des `ReadingPanel`, feuille = `h1` de la page. Seul écart,
  assumé : la racine se nomme « Aurélien Feignon » dans le fil, « Vue d'ensemble » sur le retour
  visible des sections — le nom du site, pas un libellé de bouton. Aucun changement de code.
- ⚠️ **Une CSP stricte supprimerait les blocs `ld+json` en silence** — note dans
  `src/seo/json-ld.ts` pour l'ADR-0015 (Phase 14) : il faudra un `nonce` ou un condensat.
- ✅ **Les six arbitrages de P4-07 et P4-08 sont TRANCHÉS** (2026-08-16, `phase-4-log.md` §14.8) :
  garder les deux frontières d'erreur, garder le monogramme d'attente, laisser `og:type` à
  `website`, laisser l'`og:image` sans condensat, laisser `/favicon.ico` nu en 404, ne rien changer
  aux 273 Mo. **Ne les repose pas** — chacun porte sa condition de réouverture.
  ⚠️ Ils ont été posés **après la fusion**, parce qu'ils étaient consignés en prose au lieu d'être
  présentés comme une liste de décisions. **Une tâche qui produit des arbitrages les pose au moment
  où ils naissent.**
- ⚠️ **Le sélecteur de langue est rendu par chaque page**, à l'intérieur du `main` — inhabituel pour
  une commande de portée globale. Ses options dépendent de la page, donc un layout ne peut pas le
  rendre. Choix de gabarit, à trancher.
- **`EntityList` ne sert plus qu'aux projets** ; les expériences et les compétences ont leur
  composant. Il reste parce qu'un projet n'a qu'un titre et un résumé, pas parce qu'il est générique.
- ✅ **`getFeaturedProjects` retiré le 2026-11-11** (aucun appelant de production). ⚠️ Le drapeau
  `featured` d'un **projet** reste porté par le contenu et validé, mais rien ne le lit : à rebrancher
  quand une vue en aura l'usage. Celui des compétences est lu (`knowsAbout`, P4-09).
- **La liste blanche MDX n'est pas une barrière de sécurité** : à reprendre tel quel à l'audit de la
  Phase 14.
- **Mesure CPU en régime stable** (P11-08) : le seul relevé date d'une minute après démarrage — 32 %,
  au-dessus du seuil d'alerte de 25 %. Ce n'est pas une mesure valide.
- ✅ **`workflow_dispatch` dans `ci.yml` depuis le 2026-10-29** : rattrapage par `deploy/README.md`
  §8.4, et plus d'annulation des runs de `main` (raison dans `ci.yml`).
- ✅ **`deploy.sh` survit à une coupure SSH depuis le 2026-11-11** : `HUP`/`PIPE` ignorés, sortie
  vers `/srv/portfolio/deploy.log`, verrou `flock`. Il **tire l'image avant de basculer `.env`** :
  dans l'ordre inverse, le pull refusé du 2026-11-10 avait laissé `.env` sur un tag jamais servi.
  Éprouvé sur un banc simulé (`deploy/README.md` §3.3), **installé sur le VPS le 2026-11-11**.
  ⚠️ Toute modification future du script se réinstalle à la main.
- ✅ **Un déploiement manquant se voit depuis le 2026-11-11** : l'image sert `X-Source-Revision` sur
  `/robots.txt`, et la sonde planifiée exige la tête de `main` une heure après sa fusion
  (`deploy/README.md` §7.3 bis). Rejouée contre la production : elle crie sur l'incident ci-dessous.
  ⚠️ Après un **rollback délibéré**, l'assumer par la variable de dépôt `UPTIME_ACCEPTED_REVISION`,
  sinon la sonde crie jusqu'à la prochaine fusion. Le job `deploy` vérifie aussi, lui-même, que
  l'origine publique sert son commit.
  Pistes **écartées** à la revue du 2026-11-11, à rouvrir si le coût se fait sentir :
  1. poser l'en-tête **à l'exécution** plutôt qu'au build — aujourd'hui `SOURCE_REVISION` invalide
     `pnpm build` à chaque commit, docs compris ;
  2. remplacer le délai de grâce (date du commit) par l'état du dernier run `ci.yml` de `main`, lu
     par l'API Actions ;
  3. viser `/robots.txt` plutôt que `/` dans le `healthcheck` de dev, si une route de métadonnées
     retient moins de mémoire sous `next dev` — à mesurer d'abord.
- ✅ **Production bloquée du 2026-11-10 au 2026-11-11** (pull refusé, jeton GHCR) : débloquée par un
  nouveau jeton, et servie à jour depuis. ⚠️ Le jeton expirera de nouveau : voir D6.
- ✅ **La CI ne dépend plus du miroir `apt` d'Ubuntu** depuis #105. ⚠️ Les E2E tournent sous le
  Node de l'image Playwright (26), comme `make e2e-prod` en local, hors de l'intervalle `engines`
  (24). C'est assumé : CI et local identiques.
- **Procédure de restauration du serveur** (R-23) : Hetzner restreint par intermittence la création
  d'instances. À écrire sous cette contrainte en Phase 15.
- **Plages Cloudflare** : un timer hebdomadaire les rafraîchit sur le VPS.
  `sudo /srv/edge/sync-cloudflare-origin-firewall.sh --check` sort en 1 s'il y a dérive.

**Pièges d'environnement rencontrés, à ne pas redécouvrir :**

- ⛔ **`make e2e-prod` ne peut pas tourner sans contournement sur cette machine** : Grafana occupe
  `127.0.0.1:3001`, que `docker-compose.prod.yml` publie en dur. Surcharger le port avec
  `ports: !override` — une surcharge de `ports` est **fusionnée** par défaut, donc `ports: []` ne
  libère rien.
- ⛔ **Une PR empilée sur une autre branche ne déclenche pas la CI** (le workflow ne se lance que sur
  les PR visant `main`), et **elle peut se fusionner dans une branche déjà morte** : c'est arrivé à
  #18, dont le travail n'a jamais atteint `main` malgré un « merged » vert. Pousser sur `main` ou
  attendre la fusion — ne pas empiler.
- ⛔⛔ **`composes` de CSS Modules ne se propage pas en chaîne.** `.b { composes: .a }` ne rend pas
  le `composes: x from './x.css'` que `.a` porte : le CSS servi n'a pas la classe externe. Composer
  explicitement. Trouvé en P4-11, dans le commit qui corrigeait le défaut que cela recréait.
- ⛔⛔ **Un harnais de mutation qui ne vérifie pas que le build a réussi** déclare « survivant » ce
  qu'il n'a jamais exécuté : la mutation casse la compilation, le banc tourne contre l'image
  précédente, et passe au vert. Contrôler le code de sortie du build **avant** de conclure.
- ⛔ **`git checkout --` ne restaure pas un fichier non suivi.** Une mutation appliquée à un fichier
  neuf y reste après la « restauration ». Relire `git status` plutôt que supposer l'arbre propre.
- ⚠️ Un `*/` dans un chemin écrit en commentaire **ferme le bloc JSDoc**. Deux fichiers s'en sont
  cassés.
- - ⛔⛔ **Playwright sort en 1 sur « No tests found ».** Un filtre `-g` qui ne correspond à rien — une
  apostrophe droite là où le titre porte une apostrophe typographique suffit — est alors lu comme un
  test en échec. Un harnais de mutation doit vérifier que son filtre **sélectionne** quelque chose
  avant de conclure. Trouvé en P4-12, sur sa première mutation.
- ⚠️ **`pnpm build` régénère `src/routing/route-manifest.ts`** avant `next build`. Le générateur rend
  la forme déjà passée par Prettier — sans quoi chaque build salissait l'arbre de travail — et un
  test compare octet à octet le fichier committé à ce que produirait le générateur aujourd'hui.
- ⚠️ **Les types de routes générés par Next périment `tsc`** après l'ajout d'un layout : `make
  typecheck` échoue sur `.next/dev/types` tant qu'un build n'a pas eu lieu. Reconstruire, pas
  débugger.
- ⚠️ **`next-env.d.ts` est VERSIONNÉ et il OSCILLE** : il importe `./.next/dev/types/…` après un
  `make up`, `./.next/types/…` après un `make build` ou `make bundle`. Il ressort donc modifié d'une
  tâche sur deux, sans que personne l'ait touché. **Ne pas le committer** au fil de l'eau — ce serait
  un aller-retour permanent selon la dernière commande lancée. Relevé en P5-09.
- ⛔⛔ **Un `str.replace` dont le motif ne correspond pas ne dit RIEN** et rend le fichier inchangé.
  P5-08 l'a payé deux fois, dont une où **les tests sont restés verts** — ils attendaient exactement
  ce que l'ancien code produisait, et seul ESLint a signalé quelque chose. Toute édition scriptée doit
  porter une assertion (`assert s != avant`) ou passer par un index de ligne vérifié. C'est le mode de
  panne que ce fichier dénonce déjà pour lui-même.
- ⚠️ **`.next` vit dans un volume Docker nommé**, pas sur l'hôte : `ls .next/…` depuis le dépôt rend
  « No such file or directory », ce qui ressemble à un build absent. Passer par le conteneur
  (`docker compose run --rm web sh -c '…'`).

**Questions Q3 à Q6, Q8, Q9, Q11, Q14 à Q19** de `docs/phase-0-questions.md` : applique la
recommandation par défaut et signale-le, ne me bloque pas dessus.

Si quelque chose est ambigu : propose une solution argumentée et marque explicitement l'hypothèse.
Ne construis jamais une architecture cachée.
```

## Entretien de ce fichier

⛔⛔ **À la fin de chaque TÂCHE, pas de chaque phase.** La section « Ta mission » a annoncé P4-10
pendant que P4-10 et P4-11 étaient livrées : deux mises à jour successives étaient des
remplacements de texte **sans vérification**, donc des no-op silencieux. Après édition, **relis** ce
que tu as écrit — c'est la règle que ce fichier applique au code, appliquée à lui-même.

⭐ Et **une seule copie de chaque chiffre** : ce fichier a porté le tableau de mesures deux fois, et
les deux avaient divergé.

⛔⛔ **Une mise à jour PARTIELLE laisse un fichier qui se contredit lui-même, et c'est pire qu'un
fichier périmé.** Constaté le 2026-08-25, sur question de l'exploitant : la section « État »
annonçait P5-06 close et la livrait dans son tableau, pendant que le paragraphe **six lignes plus
bas** disait « Restent P5-06 et P5-10, toutes deux REPORTÉES », et que la section « Ta mission »
expliquait encore comment la régler. Trois endroits, une seule vérité, deux versions.
⭐ Le remède tient en une habitude : après toute édition, **`grep` l'identifiant qu'on vient de
changer** — `grep -n "P5-06" docs/next-session-prompt.md` — plutôt que de relire de mémoire le
passage qu'on croit unique.

Mettre à jour dans le bloc ci-dessus :

- la section **État** (phase terminée, phase suivante, tâches en cours) ;
- le bloc **Décisions qui m'attendent** : retirer celles qui ont été tranchées — en les reportant
  dans `phase-0-questions.md` ou dans un ADR selon leur portée — et y monter celles qui bloquent
  réellement la suite. Ce bloc n'a de valeur que s'il ne contient QUE des questions vivantes ;
- la liste des **ADR** si de nouveaux ont été créés ou amendés ;
- la section **Ta mission cette session** ;
- les **points encore ouverts**.

Le reste est stable et n'a pas vocation à changer.
