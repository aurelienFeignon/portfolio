# Questionnaire de sortie de Phase 0

> Objectif : trancher les points encore ouverts avant d'ouvrir la Phase 1.
> Dernière mise à jour : 2026-08-11

**Comment répondre vite** — chaque question a une **recommandation**. Vous pouvez répondre
« défaut partout sauf Q4, Q9, Q12 » et ne détailler que celles-là.

Priorités :

- 🔴 **Bloque la Phase 1** — sans réponse, je ne peux pas démarrer proprement.
- 🟠 **Nécessaire avant la phase indiquée** — peut attendre, mais pas indéfiniment.
- 🟢 **Confort** — une réponse par défaut convient très bien.

Les questions déjà tranchées (Docker, VPS, Mailjet, domaine, ordre d'arbitrage) ne figurent pas
ici. Elles sont dans les ADR.

---

## Réponses enregistrées — 2026-08-11

| # | Réponse | Répercuté dans |
|---|---|---|
| **Q2** | **VPS dédié**, mais destiné à accueillir d'autres projets. → Le reverse proxy devient une **pile « edge » autonome** dès le départ, avec réseau Docker externe partagé. Caddy conservé ; déclencheur Traefik écrit (> ~5 services). | ADR-0008, `architecture.md` §7.2 |
| **Q7** | *« je ne sais pas ce qui est le mieux »* → **tranché : compte partagé + plafond bas** (20/jour global, 5/24 h par IP, 2/24 h par adresse). Sous-compte à prendre **seulement s'il est déjà inclus** dans le plan. R-20 retombe de 6 à 3. → Inclus : sous-compte `portfolio` **pris le 2026-11-25** (P10-13), plafond conservé. | ADR-0006, H-02b, R-20 |
| **Q20** | Pas d'échéance ferme, **objectif de mise en ligne début septembre 2026**. → Plan découpé en trois tranches, **mise en production avancée à la fin de la Phase 4** (T1). | `roadmap.md` § Jalons, P4-13 à P4-16 |
| **Q10** | *Répondu le 2026-08-12* : **(b) deux PDF**, `public/resume/cv-fr.pdf` et `cv-en.pdf`, fournis et **versionnés dans le dépôt public** — contrepartie assumée : les données personnelles du CV entrent dans un historique définitif. H-03 confirmée. | `vision.md` H-03, `public/README.md` |
| **Q10 bis** | *Question née de Q10, tranchée le 2026-08-12* : le CV est **non indexable** (`X-Robots-Tag: noindex`, posé par l'application et non par Caddy, donc déployé par la CI et vérifié en E2E contre l'image de production). Motif : un PDF indexé ressort seul, détaché du site qui lui donne son contexte. | `next.config.ts`, `tests/e2e/profiles/desktop-chromium/resume.spec.ts` |
| **Q1** | *Répondu le 2026-08-11* : VPS **commandé et provisionné** — Hetzner CX23 à Nuremberg, 2 vCPU / 3,7 Gio, Debian 13. H-01a confirmée, pas seulement supposée. | `deploy/README.md` §1 |
| **Q5** | **Réponse modifiée le 2026-08-11 : dépôt PUBLIC dès maintenant**, et non « privé jusqu'à la release ». Cause : GitHub Actions était bloqué par la facturation sur un dépôt privé. Actions est gratuit et illimité sur un dépôt public, et un dépôt lisible — ADR, journal de phase, gates d'accessibilité — est un argument pour un portfolio de développeur. Historique vérifié sans secret avant bascule : aucun `.env`, aucune clé. Contrepartie assumée : l'historique est définitivement visible. | `phase-1-log.md` §5 |

**Encore ouvertes** : Q3 à Q6, Q8, Q9, Q11, Q14 à Q19. Toutes peuvent prendre la
valeur recommandée sans engager l'architecture.

## Réponses enregistrées — 2026-08-14 (ouverture de la Phase 3)

| # | Réponse | Répercuté dans |
|---|---|---|
| **Q13** | **(a) confirmée par l'implémentation** : français par défaut, `/` négocie `Accept-Language` puis redirige en **307**, avec `Vary: Accept-Language`. La négociation est une fonction pure (`src/i18n/negotiate.ts`), la redirection un `src/proxy.ts` — `/` est la seule route qui ne peut pas être statique. | `phase-3-log.md` §11, `architecture.md` §4.2 |
| **Q12** | **(a) / (b) confirmées sans changement de code** : l'architecture traite les deux sans distinction. Une entité absente d'une locale n'est ni listée, ni référencée en `hreflang`, ni au sitemap — et le sélecteur de langue mène quand même à la section, en le disant. | `phase-3-log.md` §12.2, risque R-07 |

## Décisions de contenu — 2026-08-14

Posées à l'ouverture de la session, en vue de P2-11.

| # | Question | Réponse |
|---|---|---|
| **D1** | Fusionner la PR #10 ? | **Non**, pas maintenant. La Phase 3 est développée sur `feat/phase-3-i18n`, branchée **sur** `feat/phase-2-content-layer` pour ne pas en diverger. |
| **D2** | `company` et `role` d'Augure et d'Askor | **En attente.** Le CV les titre par leur produit, jamais par un employeur ni un intitulé de poste. Les expériences ne peuvent pas être rédigées sans : je n'invente pas d'employeur. ⛔ **Rappel (2026-10-30)** : toujours ouverte ; la carte mère (P8-15) tient des puces de taille égale (`uniform`) tant qu'elle l'est (`carte-mere.md` §12.1). |
| **D3** | Augure et Askor : expériences, projets, ou les deux ? | **Expériences uniquement.** `content/*/projects/` accueille ce portfolio et ce qui mérite d'être montré pour lui-même. Une seule source de vérité (ADR-0001). |
| **D4** | Niveau 1–5 des ~40 technologies | **Défaut appliqué** : je proposerai un classement d'après leur place dans les expériences, à corriger. |
| **D5** | Publier les chiffres du CV (48 services, 151 modèles, 214 migrations, 27 outils) | **Oui.** Ce sont eux qui rendent une réalisation crédible. |
| **D6** | Combien de compétences publier | **Toutes celles du CV**, `featured` sur une dizaine. La page les groupe par catégorie, le volume ne nuit pas. |
| **D7** | Rendre le paquet GHCR public | **Oui — action manuelle restante.** Le jeton `gh` local n'a pas la portée `read:packages`, je n'ai donc pas pu le faire. Chemin : *GitHub → Packages → portfolio → Package settings → Change visibility → Public*. Ensuite, sur le VPS : `docker logout ghcr.io && rm /srv/portfolio/.ghcr-token`, et retirer le `docker login` de `deploy.sh`. Bénéfice : plus de PAT à renouveler, donc plus de déploiement qui s'arrête un jour sans rapport apparent avec le code. |

## Décisions de contenu — 2026-08-16

| # | Question | Réponse |
|---|---|---|
| **D7** | Le texte d'accueil | **Le profil du CV, mot pour mot.** P4-03 avait refusé d'en écrire un, et avait raison : une prose sur le parcours d'Aurélien rédigée par une session est une affirmation sur quelqu'un que personne ne tient de lui. Celui-ci est déjà publié par le PDF que le site distribue depuis la Phase 2 — rien n'est inventé, et les deux canaux disent la même chose. Clé `site.intro`, pas `content/` : le texte ne nomme ni expérience ni projet. Déclencheur de réouverture écrit dans `fr.ts`. Le second volet de D7 — séparer les `sections[x].description` en six clés — **reste ouvert et non fait** : six clés portant trois valeurs identiques seraient une duplication sans contenu derrière. |
| **D7 bis** | `site.jobTitle` | **Aligné sur le CV**, qui porte « senior ». Deux documents publiés par le même site ne peuvent pas s'intituler différemment. |
| **D8** | Un projet représentatif d'aujourd'hui | **Née de la clôture de D3, ouverte.** Le levier n'est pas le volume mais **un** projet récent, décrit pour lui-même. Tant qu'il n'existe pas, la page Projets reste à un projet, assumé. |
| **D3** | Un seul projet publié | **Assumé, rien de plus n'est publié.** Le GitHub ne contient que quatre projets scolaires ENI de 2021, zéro étoile, dernier push octobre 2021. Les mettre à côté d'Augure **abaisserait** le signal — un CTO lit le plus faible, pas le plus fort. La profondeur technique est déjà portée par les fiches d'expérience. Le levier reste d'écrire un projet représentatif d'aujourd'hui, pas d'ajouter du volume. |

## Décision de scène — 2026-08-20

| # | Question | Réponse |
|---|---|---|
| **D10** | Deux moniteurs + un portable, ou un troisième moniteur fictif ? | **Le bureau réel est assumé : deux moniteurs et un portable.** La métaphore gauche / centre / droite tombe, et c'est cohérent avec ce que ce dépôt fait partout ailleurs — constater plutôt qu'inventer. Un troisième moniteur fictif aurait rendu la navigation plus symétrique au prix d'une scène qui cesse de décrire un lieu existant, alors que tout le dossier de référence est bâti sur des photos et un étalon mesuré. **L'affectation était déjà en place et ne change pas** : écran gauche (portrait) → *Expériences*, écran central (paysage) → *Projets*, dalle du portable → *Compétences*, plus une vue d'ensemble pour `/`. ⚠️ Conséquence pour la Phase 6 : les trois cibles n'ont **pas** la même taille apparente ni la même hauteur, et le cadrage *Compétences* est le seul à 16° de champ au lieu de 34–36° — le `fov` devra être interpolé avec la position, sinon la transition produit un zoom sec. |
| **D11** | *(2026-10-23)* Garder le bureau réel, ou une direction artistique abstraite ? | **⛔ D10 est REMPLACÉE : la scène devient NEXUS** — un noyau numérique central et trois univers (Expériences : chronologie orbitale ; Projets : réseau de nœuds ; Compétences : constellation), sombre, cyan et violet, sans post-traitement. D10 n'est pas effacée : elle reste lisible ici, et ce qui en découlait (dalles, cadrages sur leur normale, 16° de champ) est retiré avec le bureau. **Ce qui ne change pas** : la route reste la seule source de vérité (ADR-0002), la 3D reste un enrichissement (ADR-0003), et l'affectation section → cible est inchangée — chaque univers EST sa section. Décision de l'utilisateur, prototype sur `feat/nexus-prototype` ; détail, amendements d'ADR et mesures : [`nexus-prototype.md`](./nexus-prototype.md). |
| **D14** | *(2026-10-29)* La scène NEXUS n'a « aucun lien » avec les sections : quelle image ? | **⛔ La composition NEXUS de D11 est REMPLACÉE par une carte mère** — une puce par compétence, rangée par famille ; le parcours en bus principal, frise de la première année à aujourd'hui, une voie par poste simultané ; un processeur par projet, le projet principal au centre ; une piste relie une compétence à chaque projet qui l'utilise. Un arbre, puis un arbre doré, ont été essayés et écartés. **Ce que D11 garantissait est conservé** (route seule source de vérité, 3D en enrichissement, panneau de lecture, aucun post-traitement). **Ce qui change** : la scène lit un extrait minimal du contenu (slugs, familles, niveaux, dates, technologies), et le schéma de projet gagne `primary` et `experience`. Décision de l'utilisateur ; conception : [`carte-mere.md`](./carte-mere.md). |
| **D15** | *(2026-12-04)* Les maquettes Claude Design de la refonte dessinent un accueil classique avec une carte mère **SVG 2D** : (a) le SVG remplace la scène 3D, (b) la 3D reste et adopte le nouveau langage visuel, ou (c) le SVG en premier rendu et la 3D en enrichissement ? | **(b) — la scène 3D reste**, carte mère générée par `make board` comprise (D14 inchangée sur le fond). Elle adopte **le langage visuel des maquettes** : jetons (fond `#070C17` (`--color-background`), panneau `#0B1222` (`--color-panel`), bordure `#1C2A44` (`--color-border`) ; `--color-surface` reste le niveau au-dessus du panneau (`#0F1A30`)), **un accent par section** (Expériences cyan `#28D9F5`, Projets violet `#A78BFA`, Compétences ambre `#F5B83D`), Inter et JetBrains Mono **hébergées par le site** (aucune requête vers Google), logo « terminal » et favicons, en-tête avec la langue et un bouton CV, pied de page avec LinkedIn, GitHub et Confidentialité, accueil avec accroche, quatre chiffres clés et cartes de section, fiches sur le modèle « Augure », et les six animations de la maquette **transposées à la scène et au DOM**, chacune avec sa variante sans mouvement. **Écartées** : (a) jetait la scène, le chunk 3D et les paliers ; (c) faisait maintenir deux rendus synchronisés. **Tranché en même temps** : les chiffres « 5 ans », « +1 000 utilisateurs Askor », « 27 outils » et « ~3 000 tests » sont **confirmés par l'utilisateur** (son CV, qu'il a mis à jour) et entrent dans le contenu FR/EN avant d'être affichés ; **« Senior » est retiré** du site (`jobTitle`, `intro`) ; le bouton du CV **mène à `/[locale]/contact`** (libellé « Recevoir le CV » / « Get my résumé », ajusté en revue de P8-18 : la page envoie le CV, elle ne le télécharge pas) ; les fiches gagnent des champs **facultatifs** (chiffres, parcours, réalisations par thème) dont le texte est validé par l'utilisateur ; les éléments de démonstration de la maquette (« Rejouer le démarrage », la phrase d'aide) ne sont pas repris ; un clic sur une zone de la carte (hors de tout élément) mène à sa section, un clic sur un élément garde la règle de `carte-mere.md` §8, le clavier passant par les cartes. Décision de l'utilisateur ; note d'arbitrage et tâches : `roadmap.md`, Phase 8 (P8-16 à P8-24), [`carte-mere.md`](./carte-mere.md) §13. |
| **D16** | *(2026-12-08)* Afficher la carte 3D sur téléphone ? | **Non.** Sous 60rem — la largeur où le site bascule déjà en mise en page mobile, et la requête même de ses feuilles de style —, la scène n'est **pas chargée** : palier `none` (ADR-0003 amendé), ni canvas, ni contexte WebGL, ni octet de three ou du plan de la carte, et la sonde WebGL n'a pas lieu. Le cadre de l'accueil mobile (`SceneFrame` `flow`, maquette `Mobile`, P8-25) est **retiré**. **Écartée** : « tout écran tactile », qui retirait aussi la carte aux tablettes et aux ordinateurs tactiles. La décision se prend au premier affichage : un téléphone tourné en paysage reste sans carte. Décision de l'utilisateur ; tâche `roadmap.md` P8-26. |

## Décision de performance — 2026-10-29

| # | Question | Réponse |
|---|---|---|
| **D13** | Le critère de sortie de la Phase 7, « aucune régression des Core Web Vitals », est-il tenu ? | **Oui, tenu — la Phase 7 est close.** Aucune régression depuis #58 (LCP à ±10 ms, CLS 0), mais #58, qui a livré P7-03 et P7-08, a dégradé le LCP mobile simulé : au-dessus de la cible, sous le seuil bloquant, témoin sans scène compris. L'écart devient une **dette chiffrée, P11-11**, comme le TBT de la Phase 5. Décision de l'utilisateur. Mesures : `performance-budget.md` §6.4. ⭐ P11-11, instruite le jour même, a montré que l'écart n'existe que dans la simulation Lantern (§6.5). |

## Décision de budget — 2026-08-20

| # | Question | Réponse |
|---|---|---|
| **D9** | La cible du chunk 3D, mesurée sous son plancher | **Cible portée à 260 Ko, seuil bloquant inchangé à 320 ; la Phase 8 passe de 260/350 à 300/350.** P5-01 a mesuré `three` + React Three Fiber à **237,5 Ko gzip** sans une ligne de `drei` : la cible de 220 Ko était **inférieure au plancher de ce qu'on installe**, donc intenable — même défaut que le budget « First Load JS » de la Phase 1, révisé pour la même raison. 260 laisse ~22 Ko, soit un à deux composants `drei` (un composant coûte 0,9 Ko, quatre en coûtent 65,3). La ligne de la Phase 8 avait été dimensionnée comme « cible de la Phase 5 + 40 » et monte avec elle, sans quoi la direction artistique n'aurait plus aucune marge. ⭐ Aucune ligne de code n'existe encore : la révision n'excuse rien, elle enregistre un plancher. Détail et mesures : `performance-budget.md` §4.3. |

---

## Bloc A — Infrastructure et déploiement

### Q1 🔴 — Le VPS existe-t-il déjà, ou est-il à commander ?
*Pourquoi ça compte* : conditionne P1-15 (déploiement du squelette). Si le VPS n'existe pas encore,
P1-15 passe en `BLOCKED` et devient la première tâche de la Phase 2 — c'est prévu et sans gravité,
mais je dois le savoir pour ne pas planifier à vide.

- [ ] a. Déjà en service (celui d'Augure ou un autre)
- [ ] b. À commander — hébergeur pressenti : ______
- [ ] c. Pas avant plusieurs semaines

**Recommandation** : sans objet, c'est un fait à constater.
**Réponse** : ______

---

### Q2 🔴 — Le portfolio tourne-t-il sur le **même VPS qu'Augure** ou sur un VPS dédié ?
*Pourquoi ça compte* : c'est la question la plus structurante du bloc, et elle n'était pas encore
posée. Sur un VPS partagé, il faut un **reverse proxy unique** pour les deux projets (on ne peut
pas avoir deux services sur le port 443), et les ressources sont partagées : un pic sur Augure
dégrade le portfolio, et inversement. Cela change la configuration de déploiement, pas
l'architecture applicative.

- [ ] a. Même VPS qu'Augure, Caddy mutualisé en frontal des deux
- [ ] b. VPS dédié au portfolio
- [ ] c. Même VPS, mais Augure a déjà son propre reverse proxy — à intégrer : ______

**Recommandation** : **(a)** si le VPS a de la marge (H-01a : 2 vCPU / 2 Go pour l'ensemble). Un
portfolio en pages statiques consomme très peu. Si Augure est déjà à l'étroit, alors **(b)**.
**Réponse** : ______

---

### Q3 🟠 *(Phase 11)* — CDN/proxy en frontal (Cloudflare offre gratuite) ?
*Pourquoi ça compte* : compense l'origine mono-région (risque R-16). Un recruteur hors de la zone
du VPS subit sinon un TTFB dégradé, alors que les Core Web Vitals sont une exigence.

- [ ] a. Oui, dès le départ
- [ ] b. Décider en Phase 11, sur mesure réelle multi-région
- [ ] c. Non, jamais de tiers devant le site

**Recommandation** : **(b)**. Mesurer d'abord ; l'ajouter est rapide si le besoin est démontré.
**Réponse** : ______

---

### Q4 🟢 — Déploiement déclenché par la CI (SSH + `docker compose pull/up`) ?
*Pourquoi ça compte* : l'alternative est un déploiement manuel, non traçable et sujet à dérive.

- [ ] a. Oui, automatique après gates verts sur la branche principale
- [ ] b. Automatique, mais avec une approbation manuelle avant la bascule
- [ ] c. Manuel

**Recommandation** : **(a)**. Avec rollback par tag SHA, le filet est suffisant pour un portfolio.
**Réponse** : ______

---

### Q5 🟢 — Dépôt GitHub public ou privé ?
*Pourquoi ça compte* : un dépôt public est en soi un argument pour un portfolio de développeur
(on peut lire le code, les ADR, la CI). Il impose en revanche une hygiène stricte sur les secrets
et rend l'historique définitivement visible. Sans incidence sur GHCR ni sur les minutes de CI à
cette échelle.

- [ ] a. Public dès le départ
- [ ] b. Privé, publié à la release
- [ ] c. Privé définitivement

**Recommandation** : **(b)**. On garde la liberté de tâtonner pendant la construction, et le dépôt
devient un atout au lancement — l'historique montrant la démarche par phases est un bon signal.
**Réponse** : ______

---

### Q6 🟠 *(Phase 15)* — Supervision : où envoyer les alertes ?
*Pourquoi ça compte* : R-15 — sans sonde externe, une panne du VPS peut durer des jours sans que
vous le sachiez.

- [ ] a. E-mail vers `aurelien.feignon@gmail.com`
- [ ] b. Autre canal : ______
- [ ] c. Aucune alerte

**Recommandation** : **(a)**, avec une sonde externe gratuite (vérification HTTP toutes les 5 min).
**Réponse** : ______

---

## Bloc B — Messagerie et CV

### Q7 🟠 *(Phase 10)* — Sous-compte Mailjet dédié, ou compte partagé avec Augure ?
*Pourquoi ça compte* : **dernier point ouvert du risque R-20**. Le domaine dédié cloisonne la
réputation, pas le quota. Sur un compte partagé, un abus du formulaire peut épuiser le quota et
**interrompre les e-mails d'Augure en production**.

- [ ] a. Sous-compte Mailjet dédié au portfolio
- [ ] b. Compte partagé, protection par le seul plafond journalier
- [ ] c. Compte Mailjet entièrement séparé

**Recommandation** : **(a)** si le plan le permet. Sinon **(b)** avec un plafond conservateur — le
risque résiduel est acceptable pour un portfolio, à condition que le plafond soit réellement bas.
**Réponse** : **(a)** le 2026-11-25 (P10-13) — l'offre gratuite inclut un sous-compte, créé sous le
nom `portfolio`, **et** le plafond de (b) est conservé, le cloisonnement du quota n'étant pas établi.

---

### Q8 🟠 *(Phase 10)* — Quel est le quota du plan Mailjet en vigueur ?
*Pourquoi ça compte* : le plafond journalier du portfolio doit être calibré **sous** ce quota, en
tenant compte de ce qu'Augure consomme déjà.

- Quota du plan : **200** / jour, **6 000** / mois — offre gratuite, relevée le 2026-11-25 (P10-11)
- Consommation habituelle d'Augure : **non relevée**

**Recommandation** : si le plan gratuit s'applique (~200/jour), réserver **20 envois/jour** au
portfolio. C'est très au-dessus du trafic attendu et très en dessous du seuil de nuisance.
**Réponse** : offre gratuite confirmée, **20/jour conservé** (ADR-0006).

---

### Q9 🟠 *(Phase 10)* — Adresse d'expédition et de réponse du CV ?
*Pourquoi ça compte* : l'expéditeur doit être aligné sur le domaine du portfolio pour que DMARC
soit satisfait (P1-17).

- Expéditeur : `______@______` (proposition : `cv@<domaine>` ou `contact@<domaine>`)
- Adresse de réponse : ______ (proposition : votre adresse personnelle, pour recevoir les retours)
- Nom affiché : ______ (proposition : votre nom complet)

**Recommandation** : expéditeur `contact@<domaine>`, réponse vers l'adresse personnelle.
**Réponse** : ______

---

### Q10 🟠 *(Phase 10)* — Le CV est-il un PDF statique, et en combien de versions ?
*Pourquoi ça compte* : détermine s'il faut une version par locale, et donc si l'envoi dépend de la
langue du visiteur.

- [ ] a. Un seul PDF, bilingue ou en français
- [ ] b. Deux PDF : `cv-fr.pdf` et `cv-en.pdf`, envoyés selon la locale
- [ ] c. PDF généré dynamiquement depuis le contenu Markdown

**Recommandation** : **(b)**. Cohérent avec un portfolio bilingue, et sans coût technique. **(c)**
est séduisant mais c'est un projet en soi — hors périmètre v1.
**Réponse** : ______

---

## Bloc C — Contenu et produit

### Q11 🟠 *(Phase 2)* — Volume réel de contenu ?
*Pourquoi ça compte* : valide H-05, qui justifie l'absence de base de données et d'index de
recherche. Au-delà de ~200 entrées, l'ADR-0001 serait à réexaminer.

- Expériences : ______ · Projets : ______ · Compétences : ______

**Recommandation** : sans objet, c'est un fait. Pour information, l'architecture est confortable
jusqu'à quelques dizaines d'entrées par type.
**Réponse** : ______

---

### Q12 🟠 *(Phase 3)* — Tout le contenu est-il traduit en anglais, ou certains éléments
restent-ils en français uniquement ?
*Pourquoi ça compte* : détermine si la règle de repli (risque R-07 : ne pas lister, ne pas
référencer en hreflang, ne pas mettre au sitemap) est un cas limite rare ou un cas courant à
soigner dans l'interface.

- [ ] a. Tout est traduit, systématiquement
- [ ] b. L'essentiel est traduit, certains projets secondaires resteront en français
- [ ] c. L'anglais viendra plus tard, on démarre en français

**Recommandation** : **(a)** pour les expériences et les compétences (volume faible, fort impact
recruteur international), **(b)** toléré pour les projets secondaires. L'architecture gère les deux
sans changement.
**Réponse** : ______

---

### Q13 🟢 *(Phase 3)* — Langue par défaut et comportement de `/` ?

- [ ] a. Français par défaut, `/` négocie via `Accept-Language` puis redirige
- [ ] b. Français toujours, sans négociation
- [ ] c. Anglais par défaut

**Recommandation** : **(a)**. Un recruteur anglophone arrive directement en anglais, sans perdre
l'ancrage français.
**Réponse** : ______

---

### Q14 🟢 — Quels liens externes et quelles pages secondaires en v1 ?

- [ ] GitHub — URL : ______
- [ ] LinkedIn — URL : ______
- [ ] Autre (Mastodon, site perso, publications…) : ______
- [ ] Page « À propos »
- [ ] Page « Contact » distincte de la demande de CV

**Recommandation** : GitHub, LinkedIn, page « À propos », et une page « Contact » qui porte le
formulaire de CV plutôt qu'une page séparée.
**Réponse** : ______

---

### Q15 🟢 — Blog en v1 ?
*Pourquoi ça compte* : H-06. Ajouter un 4e type de contenu est peu coûteux **plus tard**, mais
c'est une section de plus à concevoir, traduire et alimenter maintenant.

- [ ] a. Non, pas en v1
- [ ] b. Oui

**Recommandation** : **(a)**. Un blog vide dessert un portfolio ; il vaut mieux l'ajouter quand il
y a matière.
**Réponse** : ______

---

## Bloc D — Scène 3D

### Q16 🟠 *(Phase 8)* — D'où viennent les modèles 3D ?
*Pourquoi ça compte* : risque R-04, le plus susceptible de faire déraper le planning. La Phase 5
n'utilise que des primitives, donc la réponse peut attendre — mais pas au-delà.

- [ ] a. Je modélise moi-même (Blender)
- [ ] b. Assets sous licence permissive, adaptés
- [ ] c. Style low-poly assumé, construit avec des primitives et des matériaux soignés
- [ ] d. Assets payants

**Recommandation** : **(c)** pour la v1. Une scène low-poly cohérente et fluide vaut mieux qu'une
scène réaliste lourde et inachevée — et elle tient les budgets de performance sans effort.
**Réponse** : ______

---

### Q17 🟠 *(Phase 8)* — Y a-t-il une référence visuelle ?
*Pourquoi ça compte* : la vision décrit « mon environnement de travail ». Une photo de votre poste
réel vaut mille descriptions et rend la scène personnelle plutôt que générique.

- [ ] a. Oui, je fournirai des photos de mon poste
- [ ] b. Non, invente une ambiance cohérente — préférences : ______
- [ ] c. Références visuelles externes : ______

**Recommandation** : **(a)**. C'est l'élément qui distingue ce portfolio d'une démo Three.js.
**Réponse** : ______

---

### Q18 🟢 *(Phase 13)* — Expérience mobile de la scène ?

- [ ] a. Scène décorative non interactive, navigation par liens standards
- [ ] b. Scène interactive simplifiée
- [ ] c. Pas de scène du tout sur mobile, image statique

**Recommandation** : **(a)**. Un écran 3D de 4 cm ne se clique pas confortablement ; la scène
apporte l'ambiance, la navigation reste documentaire.
**Réponse** : ______

---

## Bloc E — Divers

### Q19 🟢 — Mesure d'audience ?

- [ ] a. Aucune en v1
- [ ] b. Solution sans cookie, auto-hébergée ou tierce
- [ ] c. Google Analytics *(implique un bandeau de consentement, donc une phase supplémentaire)*

**Recommandation** : **(a)** en v1, **(b)** ensuite si le besoin se fait sentir.
**Réponse** : ______

---

### Q20 🔴 — Y a-t-il une échéance ?
*Pourquoi ça compte* : **c'est la seule réponse qui peut modifier l'ordre des phases.** En
recherche active, on déploie le portfolio HTML complet (fin de Phase 4) et on continue la 3D
ensuite, en production. Sans échéance, on suit l'ordre nominal.

- [ ] a. Aucune échéance, projet au long cours
- [ ] b. Recherche d'emploi en cours — le site doit être en ligne avant : ______
- [ ] c. Échéance précise : ______

**Recommandation** : si **(b)** ou **(c)**, je propose de **mettre en production dès la fin de la
Phase 4** — le portfolio est alors complet, indexable et accessible — puis de livrer la 3D par
incréments sur le site déjà en ligne. C'est possible sans dette, précisément parce que l'ADR-0003
fait du documentaire le socle et de la 3D un enrichissement.
**Réponse** : ______

---

## Réponse minimale

Si vous ne répondez qu'à quatre questions, que ce soit celles-ci :

| # | Question | Effet |
|---|---|---|
| **Q1 + Q2** | VPS : existant ? partagé avec Augure ? | Débloque P1-15, fixe la configuration de déploiement |
| **Q20** | Échéance | Peut réordonner tout le plan |
| **Q7** | Sous-compte Mailjet | Ferme le dernier point du risque R-20 |

Tout le reste peut prendre la valeur recommandée : aucune de ces valeurs par défaut n'engage
l'architecture, et toutes restent réversibles à la phase concernée.
</content>
