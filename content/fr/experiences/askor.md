---
slug: askor
company: EVEA Conseil
role: Développeur Full-Stack
location: Tours · 100 % télétravail
startedAt: '2021'
technologies:
  - php
  - symfony
  - api-platform
  - react
  - zustand
  - react-flow
  - mercure
  - mysql
  - highcharts
  - microservices
  - automated-testing
highlights:
  - "Projet stratégique « mise à jour des facteurs d'impact » : développeur principal, interface avec le métier et le Data Manager ; import ramené de plusieurs heures à quelques secondes (profilage, cache, index SQL)."
  - "Module Questionnaire d'éco-conception, en développeur principal : arbre de questions conditionnelles, scoring par formules (rendu LaTeX), comparaison multi-recettes et export."
  - "Module Process/Flow, en développeur principal : éditeur graphique de procédés — produits finis, matières, procédés de transformation ou lignes de production — (React Flow, Zustand), calcul d'impacts à règles d'allocation multi-produits (BOM, fin de vie, KPI) et publication des sorties en produits réutilisables."
  - "Montées de version : React 18 → 19, PHP 8.3 → 8.5 ; Symfony 6.4 → 7.4 et API Platform 3 → 4 à venir ; tests unitaires et fonctionnels pour réduire la recette."
  - Versionnage des facteurs d'impact et sauvegarde des résultats, pour accéder aux anciens scores et modélisations ; compression des résultats de calcul.
  - "Moteur de calcul d'ACV asynchrone : Symfony Messenger et un microservice dédié, files de messages, résultats poussés en temps réel via Mercure."
  - Groupes d'utilisateurs et droits fins ; « formules de formules » pour les calculs complexes.
tagline: Développeur Full Stack · logiciel d'ACV, +1 000 utilisateurs
setting: Poste salarié · 100 % télétravail
codeAccess: Code propriétaire
figures:
  - value: '+1 000'
    label: utilisateurs
  - value: 'h → s'
    label: import des facteurs d'impact
  - value: '5 ans'
    label: sur le produit
  - value: 'React 19'
    label: et PHP 8.5, montées de version menées
journey:
  title: Le parcours d'une analyse
  summary: "L'utilisateur modélise son produit ; le calcul part en file, s'exécute hors de l'interface, et le résultat revient en direct, prêt à être comparé à d'autres scénarios."
  steps:
    - Modélisation Process/Flow
    - API Platform
    - File Symfony Messenger
    - Microservice de calcul
    - Résultat poussé par Mercure
    - Comparaison d'éco-conception
achievements:
  - theme: Performance & données
    items:
      - "Mise à jour des facteurs d'impact, en développeur principal : import de plusieurs heures à quelques secondes — profilage, cache, index SQL"
      - "Facteurs d'impact versionnés et résultats sauvegardés : anciens scores et modélisations accessibles ; résultats compressés"
  - theme: Calcul & temps réel
    items:
      - "Moteur d'ACV asynchrone : Symfony Messenger et microservice dédié, résultats poussés par Mercure"
      - "« Formules de formules » pour les calculs complexes"
  - theme: Modules produit
    items:
      - "Questionnaire d'éco-conception (développeur principal) : questions conditionnelles, scoring par formules rendu en LaTeX, comparaison multi-recettes, export"
      - "Process/Flow (développeur principal) : éditeur graphique de procédés (produits finis, matières, transformations), allocation multi-produits (BOM, fin de vie, KPI), sorties publiées en produits réutilisables"
      - "Groupes d'utilisateurs et droits fins ; échanges directs avec le métier et le Data Manager"
  - theme: Maintenance & qualité
    items:
      - "React 18 → 19, PHP 8.3 → 8.5 ; Symfony 7.4 et API Platform 4 à venir"
      - "Tests unitaires et fonctionnels pour réduire la recette"
---

Askor est un logiciel d'analyse de cycle de vie (ACV) et d'éco-conception, développé chez
EVEA Conseil. Il est distribué en SaaS, en cloud privé et sur site, et compte plus de
1 000 utilisateurs.

Le cœur du produit est un **moteur de calcul** : une analyse de cycle de vie mobilise beaucoup de
données et beaucoup de règles, et la difficulté n'est pas de la calculer une fois mais de la
recalculer quand un paramètre change, sans bloquer l'interface. D'où le calcul asynchrone :
Symfony Messenger confie le travail à un microservice dédié, et Mercure renvoie le résultat
à l'écran dès qu'il est prêt.

Le second point structurant est le **versionnage des facteurs d'impact**. Un résultat d'analyse
n'a de sens qu'accompagné des facteurs qui l'ont produit : les faire évoluer sans versionner
rendrait incomparables deux analyses menées à six mois d'intervalle. Sur le projet de mise à jour
de ces facteurs, dont j'étais le développeur principal, l'import est passé de plusieurs heures à
quelques secondes, après profilage, mise en cache et ajout d'index SQL.

## Mon périmètre

J'interviens entre interface et backend : bibliothèque de composants, workflows de modélisation,
API métier et chaîne de calcul. React Flow porte l'édition interactive, Zustand l'état de
l'interface, et PHP avec Symfony et API Platform la structuration du backend.

Je travaille directement avec le métier et le Data Manager, et je suis le développeur principal de
plusieurs modules : le questionnaire d'éco-conception, qui note et compare des recettes par des
formules, et Process/Flow, où l'on modélise des produits finis, des matières ou des procédés pour en
calculer les impacts et en publier les sorties comme produits réutilisables. Je mène aussi les montées de version du
produit, avec les tests qui permettent de les livrer sans alourdir la recette.
