# Textes de travail · FR et EN

Propositions non publiées. Les faits ASKOR proviennent du brief. Les états des projets sont ceux des fiches du dépôt, sans nouvelle validation expérimentale. Voir les [arbitrages](REFONTE-EDITORIALE-SPECIFICATION.md).

## Accueil

**Aurélien Feignon**  
**Software Engineer — Full Stack & Applied AI**

**FR** — Je transforme des problèmes métier complexes en logiciels fiables.

Depuis cinq ans, je développe des fonctionnalités pour un SaaS scientifique et industriel, du modèle de données à l’interface et à la mise en production. Mes projets personnels prolongent ce travail sur les architectures distribuées et l’IA appliquée.

**EN** — I build reliable software for complex business problems.

For the past five years, I’ve built features for a SaaS platform used in science and industry, from data modelling and API design to user interfaces and production releases. My personal projects explore distributed systems and applied AI.

| Usage | FR | EN |
| --- | --- | --- |
| Action directe | Télécharger le CV (PDF) | Download résumé (PDF) |
| Contact | Me contacter sur LinkedIn | Get in touch on LinkedIn |
| Réception | Recevoir le CV par e-mail | Email me the résumé |
| Expériences | Développer un produit dans la durée | Building and maintaining a product |
| Projets | Orchestrer des services et des agents | Coordinating services and agents |
| Compétences | Relier les réponses d’un modèle à leurs sources | Grounding model responses in source documents |
| Description site et partage | Aurélien Feignon, ingénieur logiciel full stack. Applications métier, systèmes distribués et IA appliquée. | Aurélien Feignon, full-stack software engineer working on business applications, distributed systems and applied AI. |

## EVEA Conseil · ASKOR

**Résumé de l’expérience et première réalisation**

FR — Depuis octobre 2021, je développe des fonctionnalités d’ASKOR, de la modélisation des données aux API et à l’interface de calcul d’impact environnemental.

EN — Since October 2021, I’ve worked on ASKOR features across the stack, from data models and APIs to the interface for assessing environmental impacts.

**Produit et rôle**

FR — ASKOR est une plateforme SaaS d’analyse du cycle de vie (ACV) et d’éco-conception. Elle permet de comparer l’impact environnemental de plusieurs scénarios. Au sein de l’équipe EVEA, je traduis les règles métier en modèles de données, en traitements backend et en interfaces. J’intègre ces fonctionnalités au produit et les fais évoluer après leur mise en service.

EN — ASKOR is a SaaS platform for life cycle assessment (LCA) and ecodesign. Users can compare the environmental impact of different scenarios. As part of the EVEA team, I turn domain rules into data models, backend logic and user interfaces. I integrate these features into the product and maintain them after release.

**Process · Modéliser les procédés industriels / Modelling industrial processes**

FR — Un procédé peut dépendre des sorties d’autres procédés. Quand une valeur change, les résultats doivent se propager dans le graphe en tenant compte des rendements, des pertes et des coproduits.

J’ai été le développeur principal du module Process. Mon travail couvrait l’ensemble du parcours, de l’éditeur graphique interactif à l’intégration au moteur de calcul d’ASKOR. Pour garantir la cohérence du graphe, il fallait détecter les dépendances circulaires et convertir les unités pour comparer les quantités.

EN — One process can use the outputs of another. When an input changes, the calculation needs to carry the results through the graph while accounting for yields, losses and co-products.

I was the lead developer for the Process module. My work spanned the interactive graph editor and its integration with ASKOR’s calculation engine. Keeping the model consistent involves detecting circular dependencies and converting quantities to compatible units.

**Questionnaire · Faire évoluer les règles / Managing changing rules**

FR — La réponse à une question peut déterminer quelles questions apparaissent ensuite et quelles validations s’appliquent. Les règles de notation varient aussi selon le questionnaire.

J’ai été le développeur principal du module Questionnaire. J’ai travaillé sur toute la chaîne, du paramétrage des formulaires dynamiques à l’intégration des réponses dans les calculs d’ACV. Le moteur interprète les conditions d’affichage et de validation ainsi que les règles de scoring. Le versionnement permet de distinguer les définitions successives d’un questionnaire.

EN — An answer can determine which questions appear next and which validation rules apply. Scoring rules can also vary from one questionnaire to another.

I was the lead developer for the Questionnaire module. I worked on the full workflow, from configuring dynamic forms to integrating responses into LCA calculations. The form engine evaluates visibility conditions, validation rules and configurable scoring criteria. Versioning keeps successive questionnaire definitions distinct.

**Maintenance et performance / Maintenance and performance**

FR — Je maintiens les fonctionnalités au fil des évolutions du produit. Lors d’une optimisation ponctuelle, j’ai contribué à ramener certains imports de plusieurs heures à quelques secondes.

EN — I maintain features as the product evolves. In one focused optimisation effort, I helped cut processing time for some imports from several hours to a few seconds.

Conserver ce dernier exemple une seule fois après accord. Ajouter d’autres thèmes uniquement sur confirmation.

## Projets · angles et preuves

Chaque paire propose une entrée de fiche. Les notes en italique servent à la revue. Les liens de dépôt sont ceux de links.repository dans les MDX.

### Augure

FR — J’ai conçu et développé cette plateforme personnelle en TypeScript, Node.js et Python. Des workers coordonnés par RabbitMQ traitent les données. Les outils de l’assistant appliquent les droits de l’utilisateur. Je compare les prédictions aux observations avant de décider si une hypothèse mérite un essai en simulation.

EN — I designed and built this personal project using TypeScript, Node.js and Python. RabbitMQ coordinates workers that process incoming data. The assistant’s tools enforce user permissions. I compare predictions with observations before deciding whether to test a hypothesis in paper trading.

*Dépôt privé. Montrer le parcours d’évaluation, les reprises idempotentes et l’inférence Triton décrites. Distinguer hypothèse, test rétrospectif, observation récente et décision humaine. Aucun rendement démontré. Demander un exemple publiable.*

### Dedale

FR — J’ai développé une chaîne de recherche sur des brevets qui combine recherche lexicale et vectorielle. Les réponses renvoient aux documents sources. Chaque citation reste à vérifier.

EN — I built a patent search pipeline that combines keyword and vector search. Answers link back to source documents, and each citation still needs checking.

*Dépôt privé. Tests hors ligne et d’intégration déclarés, protocoles de recherche et de RAG. Séparer simulation et modèles réels. Ne pas généraliser au corpus mondial.*

### debian-host-audit

FR — J’ai réuni plusieurs contrôles de sécurité Debian dans un rapport unique. La CI lance l’audit en lecture seule sur le runner GitHub et vérifie le résultat de chaque étape.

EN — I brought Debian security checks together in a single report. CI runs the read-only audit on the GitHub runner and checks the outcome of each step.

*Dépôt et workflow publics référencés. Le test d’intégration couvre cet environnement, sans garantie de sécurité exhaustive. Conserver les limites hors Debian.*

### Hephaistos 3D

FR — J’ai intégré le modèle Idol dans une application locale qui transforme une image en objet 3D. J’ai testé le parcours sur GPU. La prévisualisation dans le navigateur et le téléchargement PLY restent à réaliser.

EN — I integrated the Idol model into a local application that turns an image into a 3D object. I tested the workflow on a GPU. Browser previews and PLY downloads are still pending.

*Dépôt référencé. Distinguer intégration et modèle tiers. Conserver les réserves existantes sur l’accès local et les poids.*

### NCM

FR — J’explore le Next-Concept Modeling à partir des travaux de HazyResearch. J’ai préparé des données et des protocoles d’essai. Une partie de ce travail reste locale.

EN — I’m exploring Next-Concept Modeling based on work by HazyResearch. I’ve prepared data and evaluation protocols. Some of that work is only available locally.

*Fork public partiel. Aucun entraînement achevé ni gain démontré à revendiquer.*

### Portfolio

FR — J’ai conçu deux parcours bilingues autour des mêmes contenus. Les pages restent lisibles sans WebGL. La CI vérifie que la scène 3D reste hors du chargement initial.

EN — I built two ways to explore the same bilingual content. Pages remain readable without WebGL, and CI checks that the 3D scene stays out of the initial JavaScript bundle.

*Dépôt, tests et budgets consultables. Relier React, Next.js et Three.js à cette décision. Séparer résultats de laboratoire et mesures sur appareil.*

### Infrastructure

FR — J’administre mes serveurs Debian, j’y héberge des modèles de langage et j’automatise les mises à jour de dépendances avec Renovate. Je supervise les tâches automatisées à partir de leurs métriques.

EN — I manage my Debian servers, host language models and automate dependency updates with Renovate. I use metrics to monitor the scheduled jobs.

*Exploitation personnelle décrite dans la fiche. Aucun dépôt lié. Demander une vue anonymisée si utile, sans inventer de disponibilité ni exposer de configuration privée.*
