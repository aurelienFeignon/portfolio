# Architecture de l’information proposée

## Du premier écran à la preuve

Conserver le nom en H1, le métier en surtitre, une accroche puis deux phrases de profil. Garder la carte à droite aux largeurs éligibles. À gauche, PDF direct via resumeDownloadPath(locale) avec attribut download, puis LinkedIn et GitHub. Conserver « Recevoir le CV » vers contactPath dans l’en-tête, le formulaire, la consultation PDF existante et la confidentialité. Sur mobile, contrôler le nom accessible du libellé court CV. Ne pas appeler le formulaire « Me contacter ».

Garder les compteurs en second plan. Réutiliser les trois cartes SectionGuide et leurs liens de section, leurs couleurs et le survol synchronisé. Ajouter un lien de preuve distinct, frère du lien principal. Vérifier la surface cliquable si le lien couvre la carte. En cas de conflit, placer les preuves dans une liste adjacente. Aucun lien imbriqué.

| Carte | Angle | Destination de preuve après /fr ou /en |
| --- | --- | --- |
| Expériences | Ingénierie produit sur cinq ans | /experiences/askor |
| Projets | Services distribués et orchestration dans Augure | /projects/augure |
| Compétences | IA appliquée, recherche hybride et évaluation | /projects/dedale |

Utiliser les helpers de src/routing/paths.ts et les titres du dépôt. Les libellés génériques relèvent des dictionnaires. Tirer les précisions propres aux fiches de tagline ou summary, sans recopier de prose métier dans le composant. Vérifier la longueur avant de choisir le texte visible.

## Expériences et projets

Présenter EVEA en premier dans la lecture éditoriale, puis Augure identifié comme personnel. Préserver les dates réelles, l’ordre physique de la carte et Formation. Utiliser setting dès ExperienceList et type dans la présentation EntityList. Pour les projets, distinguer le statut professionnel ou personnel de la disponibilité du code. Conserver les parcours « suivant » et les liens d’origine.

- **/experiences/askor** porte le récit de contribution. Tagline pour le produit et le rôle, premier highlight autonome pour le référencement, parcours pour illustrer la chaîne métier, puis thèmes Process, Questionnaire, autres contributions confirmées, qualité et maintenance. Finir par la liste technique existante. Dans chaque thème, commencer par le problème, expliciter la participation puis le comportement vérifiable. Ne pas afficher de rubrique vide. Écarter la tuile import de la fiche et garder une phrase de performance en fin de lecture.
- **/projects/askor** décrit ce que permet la plateforme, renvoie à [ASKOR](https://askor.eco/) sous réserve de vérification du lien et oriente vers l’expérience via la relation existante. Éviter la répétition des responsabilités et chiffres.
- **/experiences/augure** explique le rôle personnel, les choix d’exploitation et de contrôle. **/projects/augure** suit une hypothèse jusqu’à l’évaluation. Renvoyer de l’une à l’autre sans créer de nouvel objet dans la scène.

**Décision proposée pour les cas.** Deux ensembles de quelques paragraphes répondent à la même intention de recherche et se lisent dans un seul panneau. Les thèmes existants permettent de les repérer sans changer le schéma. Des pages séparées disperseraient le contexte, imposeraient nouveaux chemins, traductions, canonical, sitemap, navigation et correspondances de scène pour peu de matière originale. Réexaminer si chaque module dispose d’un récit autonome, de preuves publiables et d’un besoin de partage distinct. Des ancres stables seraient une première option si nécessaire.

## Quatre domaines, cinq familles techniques

En tête de /skills, quatre courts paragraphes avec liens vers les fiches. En dessous, conserver SkillList avec ses cinq familles et ses titres identifiables. Cette organisation dissocie les problèmes traités des types d’outils. Aucun changement de category, level, featured ou des fichiers générés pour cette seule raison. Aucun pourcentage. Les compétences transversales peuvent apparaître dans plusieurs récits.

| Domaine | Compétences contextualisées | Fiches cibles |
| --- | --- | --- |
| Software Engineering | Conception métier, tests, API et interface React, Next.js et Three.js | expériences ASKOR et projet portfolio |
| Backend & Architecture | Graphes et calcul PHP/Symfony, TypeScript/Node.js, SQL, PostgreSQL, RabbitMQ et Redis | expériences ASKOR et Augure |
| Applied AI | Agents et appels d’outils, RAG hybride, Python, ML, évaluation et inférence | projets Augure, Dedale, Hephaistos 3D |
| Infrastructure & Reliability | Linux, Docker, déploiement, CI/CD, supervision, sécurité et automatisation | projets infrastructure, debian-host-audit et portfolio |

Pour un lien associé à une technologie, vérifier sa présence dans technologies. Pour une pratique métier sans slug, pointer vers le cas qui la démontre. Ne pas créer de route skills/[slug].

## Trame éditoriale commune

1. Situer l’utilisateur et son problème, puis les contraintes qui expliquent la difficulté.
2. Nommer le collectif et le périmètre individuel.
3. Décrire l’approche, la décision prise, l’alternative écartée si documentée et la réalisation observable.
4. Donner le résultat, son protocole et un lien de preuve disponible. Indiquer la limite et la suite connue.
5. Rattacher les compétences à ces décisions.

Chaque élément est facultatif si inconnu ou confidentiel. Utiliser des items de thème pour les expériences et des intertitres MDX pour les projets. Aucun composant générique supplémentaire. Si un schéma aide plus tard, le légender « Représentation conceptuelle » ou « Conceptual illustration » et fournir son équivalent textuel.
