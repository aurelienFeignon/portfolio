# Protocole de validation

**État au cadrage** — inspection statique uniquement. Les critères suivants sont à exécuter après validation. Aucun résultat historique ne vaut validation du candidat.

## Référence et exécution

Consigner révision, versions, données d’essai, navigateur, largeur, capacité WebGL, préférence de mouvement et environnement. Comparer base fraîche et candidat sur la même machine. Utiliser le Makefile de main et la [stratégie de tests](testing-strategy.md) §8 dans Docker. Vérifier la cohérence de SITE_URL au build et à l’exécution.

- Pendant les lots, lancer make check-content, make board puis examiner le diff, make lint, make typecheck, make test et make coverage. Contrôler le rendu MDX, les imports entre couches et la parité des relations.
- Vitest impose 80 % sur lignes, fonctions et instructions, 75 % sur branches. Les quatre seuils sont à 95 % pour content, i18n, routing, seo, scene/state et features/resume selon vitest.config.mts. Ne pas assouplir les exceptions de traduction au-delà des clés approuvées.
- Pour la qualification, utiliser make ci et contrôler ses étapes dont build, bundle, taille d’image, E2E et Lighthouse. Vérifier aussi la suite dédiée make e2e-resume avec expéditeur local. Consigner les écarts de l’environnement rootless et les reproduire sur la base avant de les classer.

## Matrice d’acceptation

| Exigence | Vérification FR et EN | Preuve de sortie |
| --- | --- | --- |
| E1 | Lire la page dès le HTML initial. Un H1 au nom, titre métier, cinq ans, problème et rôle. Vérifier l’accord avec le CV et la lisibilité des quatre tuiles. | HTML et captures desktop 1440, mobile 390 et 393 px |
| E2 | Depuis chaque accueil, ouvrir chacune des trois preuves en une action. Tester les liens de section indépendamment, retour navigateur, changement de langue, LinkedIn et GitHub. | navigation-journey, external-links, i18n-routing et revue clavier |
| E2 · CV | Vérifier les deux PDF, leur langue, téléchargement direct et consultation depuis Contact. Formulaire sans JS, succès local, adresse invalide, indisponibilité et limites, redirection 303, PDF disponible même en cas de plafond. | resume.spec.ts et tests/resume-e2e, aucun envoi réel |
| E3 | Vérifier EVEA, statut personnel Augure, Formation, type du projet, origine et fiche suivante. Contrôler les deux thèmes dans le DOM, résumé SEO et place secondaire de l’import. | experiences.spec.ts, projects.spec.ts, relecture par l’auteur |
| E4 | Suivre au moins un lien par domaine, vérifier les cinq listes nommées, les technologies et les preuves accessibles. Vérifier le statut privé, le fork, le modèle tiers et les limites expérimentales. | skills.spec.ts et tableau de revue par fiche |
| E5 · SEO | Comparer manifeste et sitemap. Canonical absolue par page, alternatives réciproques, lang, titres, descriptions, Open Graph et image sans troncature. Vérifier Person.jobTitle, knowsAbout, fils d’Ariane, robots, 404, chemins légaux et Contact sans indexation des issues. | share-metadata, structured-data, not-found et inspection des HTML générés |
| E5 · Accessibilité | Parcourir au clavier le lien d’évitement, le menu, les cartes, le sélecteur et le formulaire. Focus visible après navigation, ordre des titres, libellés accessibles, contraste WCAG AA, zoom 200 %, largeur 320 px, aucune perte de contenu. | accessibility, responsive, tests manuels et captures |
| E5 · Scène | Vérifier survol croisé, sélection, caméra et cadre de la fiche, historique, changement de langue, Contact et panne WebGL. Tester juste sous et à 60rem. Sous le seuil, aucun canvas ni chunk de scène. En mouvement réduit, valeurs finales lisibles sans animation. | scene-mount, scene-reading-pages, scene-select, scene-failure, scene-width et mobile-safari/no-scene |

Exécuter les profils Playwright desktop-chromium, desktop-webkit, mobile-safari, no-js, no-webgl et reduced-motion selon leurs parcours existants. Vérifier les scénarios partagés scene-mounted. Comparer au minimum les deux accueils, les index, ASKOR et Augure dans les deux collections, Dedale et Contact. Examiner les autres projets pour les textes longs et les liens.

## Performances et décision

D’après le [budget](performance-budget.md), reprendre les lignes en vigueur et conserver les autres contrôles du dépôt. Valeurs cible / plafond.

| Mesure | Cible | Plafond |
| --- | ---: | ---: |
| JS partagé | 136 Ko | 146 Ko |
| JS propre à une page de contenu | 25 Ko | 40 Ko |
| JS total avant interactivité du contenu | 120 Ko | 160 Ko |
| Chunk 3D différé | 300 Ko | 350 Ko |
| LCP | 1,8 s | 2,5 s |
| CLS | 0,02 | 0,05 |
| INP | 150 ms | 200 ms |

Le budget cible total de 120 Ko est inférieur au socle historique mesuré. Signaler cette tension sans modifier les seuils. Relever chaque mesure selon le périmètre de son script. Vérifier l’isolation de la scène et le rendu statique hors exceptions nommées. Comparer plusieurs passages Lighthouse sur l’image de production locale, surveiller TBT, polices et tâches longues. Mesurer séparément les interactions et le GPU sur appareil réel. Lighthouse seul ne valide pas l’INP terrain.

Pour chaque contrôle, enregistrer base, candidat, écart, trace et verdict (réussi, échec, non mesuré). Bloquer la livraison en cas de dépassement bloquant, perte de fonctionnalité, affirmation non autorisée ou régression significative inexpliquée. Reporter explicitement les contrôles terrain manquants. Aucune modification de déploiement pour cette qualification.

## Bilan du 14 décembre 2026

Cadrage approuvé, base de033aa, candidat applicatif dfbfc2d. Voir la [PR 179](https://github.com/aurelienFeignon/portfolio/pull/179) et le [premier passage de qualification](https://github.com/aurelienFeignon/portfolio/actions/runs/49260259576). Le dernier commit documentaire doit repasser les contrôles obligatoires avant fusion.

- **R1** — trois accès directs depuis les cartes, PDF bilingue, envoi par Contact et accès LinkedIn. Comparaison de l’accueil, des index et du détail ASKOR en FR/EN à 320, 390 et 1 440 px. Aucun débordement horizontal sur ces 30 vues par révision.
- **R2** — le titre du profil et celui de Person sont communs aux deux langues. Les réalisations de l’équipe sont distinguées de la contribution individuelle. Process et Questionnaire apparaissent dans les thèmes visibles. Le gain d’import reste un exemple secondaire. Pas de nouveau chiffre ni d’attribution de responsabilité principale.
- **R3** — sept projets révisés en complément du produit ASKOR, quatre domaines de lecture, 51 compétences et cinq familles. Validation des 122 fichiers. Les deux plans de carte générés conservent leurs 88 pistes sans liaison perdue. Les étiquettes suivent la graphie ASKOR et l’ordre des fiches.
- **R4** — priorité éditoriale facultative des expériences dans le dépôt de contenu, appliquée à la liste et à la navigation suivante. Aucun changement de route, de moteur 3D, de dépendance ou de configuration de déploiement.
- **R5** — CI verte sur les 111 fichiers Vitest (1 592 tests, couverture de lignes 98,66 %), les 203 parcours Playwright et les 5 scénarios sans JS du formulaire avec expéditeur local. Les délais dépassés en exécution locale concurrente ont été respectés après séparation des suites, sans changer leurs limites. Le test de permissions ignoré localement sous rootless passe en CI. Avertissement ESLint préexistant sur TONES dans src/ui/mdx/components.tsx.
- **R6** — README bilingue, schéma d’expérience, roadmap et notes de reprise mis à jour. Les PDF sont inchangés. Revoir les compteurs et le profil lors de leur prochaine mise à jour. L’architecture n’a pas changé, aucun nouvel ADR.

### Mesures et réserves

- Socle partagé de 130,9 Ko, pages de contenu à 22,3 Ko et 3D différée de 252,9 Ko. Isolation de la scène vérifiée.
- Le contrôle Docker de référence passe à 97 Mo sur GitHub. Le stockage local containerd indique 406,30 Mo pour le candidat et 406,23 Mo pour la base, au-dessus des 400 Mo si le même plafond est appliqué localement. Les métriques des deux environnements ne sont pas interchangeables. Aucun seuil relevé.
- Lighthouse CI relève 100 en accessibilité et SEO sur /fr et /fr/experiences/askor en mobile et ordinateur. Performances respectives de 100 et 100 sur mobile, 80 et 93 sur ordinateur.
- Sur le banc Docker local, scores avant et après identiques (99 sur mobile, 69 et 70 sur ordinateur), CLS nul et LCP inférieur à une seconde. Un seul passage par version et par configuration. Le TBT sur ordinateur reste élevé, de 16,28 à 18,17 s sur l’accueil et de 14,77 à 14,48 s sur ASKOR. Cette variation demande une série de mesures pour être interprétée. Ne pas en déduire un INP réel. Les mesures terrain et GPU de P8-24 restent ouvertes.

Après fusion, vérifier la révision de l’origine publique dans le workflow de main. En cas de régression, suivre la procédure de retour arrière du [guide de déploiement](../deploy/README.md) et rétablir ensemble les contenus et les étiquettes de carte de la version retenue.
