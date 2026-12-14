# Plan de réalisation proposé

**Cadrage approuvé le 14 décembre 2026.** Voir le [bilan de réalisation](REFONTE-EDITORIALE-VALIDATION.md) pour le suivi des étapes. Les identifiants R0–R6 désignent ce chantier éditorial, indépendamment des phases de la [roadmap](roadmap.md). Documents de travail dans docs/ pour conserver les six noms demandés. Aucun changement des statuts historiques.

Après validation explicite, récupérer main depuis origin et partir de FETCH_HEAD conformément à AGENTS.md. En cas de refus SSH, signaler le blocage et vérifier la même source en HTTPS avant toute création. Préférer un répertoire de travail Git distinct pour laisser intacts feat/bloc-formation et ses cinq modifications locales. Vérifier les différences avec de033aa et les éventuels travaux concurrents sur Contact et la scène. Ne pas rejouer Formation, déjà fusionnée. Livrer par lots bilingues révisables. Garder R2–R4 ensemble avant publication pour éviter un affichage partiel. La consigne de livraison du 14 décembre autorise la fusion sur main après qualification par la PR obligatoire et le déploiement associé.

## R0 · Cadrer

- **Objectif et périmètre** — établir l’état des deux langues, de la scène, du CV et des preuves.
- **Dépendances et fichiers** — brief, AGENTS.md, main, docs, src, tests et content en lecture. Seuls les six documents REFONTE-EDITORIALE sont produits.
- **Risque et contrôles** — documentation historique contradictoire. Confronter journaux, fichiers et historique Git. Contrôler les chemins et la parité des inventaires.
- **Acceptation et clôture** — [audit](REFONTE-EDITORIALE-AUDIT.md) remis, [arbitrages](REFONTE-EDITORIALE-SPECIFICATION.md) soumis. Attendre l’accord explicite et consigner les réponses avant R1.

## R1 · Fixer les parcours

- **Objectif et périmètre** — valider l’[organisation](REFONTE-EDITORIALE-ARCHITECTURE-INFORMATION.md), les destinations et les responsabilités de chaque page.
- **Dépendances et fichiers** — R0 validée, base fraîche. Examiner src/routing/paths.ts, section-links.ts, SectionGuide, ExperienceList et EntityList.
- **Risque et tests** — confusion entre produit et contribution. Rejouer sur la base les parcours clavier, sans JS et avec scène. Capturer accueil, listes et détails FR/EN, bureau et téléphone.
- **Acceptation et clôture** — chaque pilier a une destination vérifiée, PDF et contact sont distincts, aucun nouveau slug. Archiver la référence visuelle et les mesures initiales.

## R2 · Rédiger le profil et ASKOR

- **Objectif et périmètre** — appliquer les [textes bilingues](REFONTE-EDITORIALE-CONTENUS-FR-EN.md) validés, avec deux thèmes métier visibles et des métadonnées alignées.
- **Dépendances et fichiers** — R1, autorisations de publication, choix D7. src/i18n/messages, content/{fr,en}/experiences/askor.md et projects/askor.mdx, (home)/key-figures.ts seulement si confirmé.
- **Risque et tests** — titre commun refusé par le test de traduction, corps non rendu, résumé obsolète. Vérifier les clés exactes, check-content, rendu des thèmes et description SEO dans les deux langues.
- **Acceptation et clôture** — E1 et E3 sur le texte, relecture métier et linguistique approuvée. Aucune donnée en attente exposée.

## R3 · Relier les compétences aux projets

- **Objectif et périmètre** — quatre domaines, sept récits de projets et rôle personnel Augure. Réutiliser les relations existantes.
- **Dépendances et fichiers** — R1 et vocabulaire R2. content/{fr,en}/projects, experiences/augure.md, skills/page.tsx, SkillList, src/content/repository.ts et dictionnaires.
- **Risque et tests** — décalage de taxonomie ou résultat surévalué. Vérifier les liens, les états de preuve et les deux variantes des fiches. Comparer make board à la référence.
- **Acceptation et clôture** — E4 vérifiée, cinq familles conservées, tout écart de plan ou d’étiquette expliqué et relu.

## R4 · Intégrer les parcours

- **Objectif et périmètre** — actions CV et contact, liens de preuve, statuts dans les listes et adaptations responsives.
- **Dépendances et fichiers** — R2 et R3. (home)/page.tsx et home.module.css, src/ui/section-guide.tsx, experience-list.tsx, entity-list.tsx, pages de listes, CSS Modules et tests associés. Garder ReadingPanel et SceneFrame.
- **Risque et tests** — recouvrement des liens, débordement ou rupture des transitions. Tester les zones de clic, focus, menu mobile, compteurs, PDF et envoi local. Comparer les captures P8-25 et la base R1.
- **Acceptation et clôture** — E2 et E3 vérifiées dans le DOM, avec et sans scène. Aucun nouveau code client nécessaire pour les liens.

## R5 · Qualifier

- **Objectif et périmètre** — vérifier E1–E5 selon la [matrice](REFONTE-EDITORIALE-VALIDATION.md).
- **Dépendances et fichiers** — R4, environnement Docker, tests/{unit,components,integration,e2e,resume-e2e}, scripts, Makefile et budgets existants.
- **Risque et tests** — confondre résultats de labo et terrain. Comparer base et candidat dans les mêmes conditions, exécuter les contrôles de production locale et isoler les défauts préexistants.
- **Acceptation et clôture** — contrôles bloquants verts, aucune régression inexpliquée. Les mesures sur matériel indisponible restent ouvertes avec P8-24, sans déclaration de réussite terrain.

## R6 · Documenter et remettre

- **Objectif et périmètre** — bilan, décisions, preuves, éléments différés et procédure de retour à la version précédente.
- **Dépendances et fichiers** — R5, README.md et README.fr.md de main, docs/roadmap.md, next-session-prompt.md, documents de décision concernés. ADR uniquement si une décision d’architecture évolue.
- **Risque et tests** — dérive entre versions ou déclenchement de la livraison par fusion. Relire les deux README, vérifier les liens, le diff final et la correspondance avec les contrôles.
- **Acceptation et clôture** — remise d’un bilan daté avec révision, limites et suivi. Séparer l’accord de publication de la validation éditoriale.
