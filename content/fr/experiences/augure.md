---
slug: augure
company: Augure
role: Fondateur, Product Owner et développeur
startedAt: '2025'
technologies:
  - typescript
  - python
  - nodejs
  - react
  - react-flow
  - websocket
  - prisma
  - pydantic
  - postgresql
  - timescaledb
  - redis
  - rabbitmq
  - docker
  - traefik
  - tensorflow
  - xgboost
  - nvidia-triton
  - cuda
  - minio
  - grafana
  - cloudflare-tunnel
  - github-actions
  - microservices
  - event-driven-architecture
  - llm-integration
  - tool-calling
  - structured-outputs
  - autonomous-agents
  - time-series
  - documented-architecture
  - distributed-reliability
  - automated-testing
highlights:
  - "Assistant conversationnel agentique intégré au produit : orchestrateur de tool-calling exposant 27 outils métier au modèle, avec réponses en streaming."
  - "Abstraction multi-fournisseurs de modèles de langage : interface client unifiée avec adaptateurs Anthropic, OpenAI, Gemini, Ollama et bonsai auto-hébergé, clés d'API chiffrées au repos."
  - "Architecture microservices événementielle : environ trente workers spécialisés orchestrés par RabbitMQ, avec files de rebut, supervision et reprises idempotentes."
  - "Pipeline de machine learning de bout en bout : ingestion, features, entraînement TensorFlow/Keras et XGBoost, inférence GPU via NVIDIA Triton."
  - RFC d'architecture de 35 chapitres et 169 décisions tracées, transformant la plateforme en laboratoire de recherche auditable.
  - "Contrats typés cross-langage : génération Prisma vers JSON Schema puis Pydantic, avec gardes structurelles en CI garantissant la parité TypeScript/Python."
  - "Séries temporelles à grande échelle sur PostgreSQL et TimescaleDB : 151 modèles, hypertables, ingestion multi-fournisseurs en temps réel."
  - "Sécurité et multi-tenant : séparation des rôles PostgreSQL au moindre privilège, JWT et Argon2, HMAC inter-services, visibilité des ressources par organisation et par rôle."
  - "Fiabilité et exploitation : moteur de backtest et indicateurs glissants, chaîne de sauvegarde et de restauration éprouvée, observabilité Grafana."
  - Intégration continue sur runner auto-hébergé, porte de tests unifiée Vitest et pytest, 214 migrations versionnées.
tagline: Porteur du projet · plateforme prédictive temps réel
setting: Projet personnel
codeAccess: Dépôt privé
figures:
  - value: '~30'
    label: workers RabbitMQ
  - value: '27'
    label: outils de l'assistant
  - value: '169'
    label: décisions d'architecture
  - value: '~3 000'
    label: tests automatisés
journey:
  title: Le parcours d'une hypothèse
  summary: "Des agents proposent de nouvelles features, horizons ou architectures. Chaque idée passe par un contradicteur, un budget GPU et une évaluation, puis un humain décide de sa mise en paper trading."
  steps:
    - Agent Hypothèse
    - Avocat du diable
    - Budget GPU
    - Entraînement
    - Agent Évaluation
    - Validation humaine
    - Paper trading
achievements:
  - theme: IA & agents
    items:
      - "Assistant agentique intégré : tool-calling sur 27 outils, streaming ; chaque outil applique les droits de l'utilisateur"
      - "Multi-fournisseurs, modèle défini dynamiquement : Anthropic, OpenAI, Gemini, Ollama ou bonsai auto-hébergé"
  - theme: Architecture
    items:
      - "Event-driven : ~30 workers RabbitMQ, files de rebut, reprises idempotentes, suivi en direct par WebSocket"
      - "RFC d'architecture (169 décisions tracées), contrats typés Prisma → Pydantic vérifiés en CI"
  - theme: ML & données
    items:
      - "TensorFlow/Keras, XGBoost, inférence NVIDIA Triton ; KPI glissants prédiction vs réel (4 fenêtres × 14 métriques)"
      - "Ingestion RSS : embeddings dans pgvector, résumé des seuls nouveaux articles ; Gemini 3 Flash comparé à bonsai"
  - theme: Qualité & sécurité
    items:
      - "~3 000 tests (Vitest + Pytest), environnements isolés, mutation testing"
      - "Clés chiffrées, protection SSRF, JWT + Argon2, rôles PostgreSQL au moindre privilège"
---

Augure est une plateforme prédictive temps réel : un monorepo TypeScript et Python de
48 services conteneurisés, en architecture événementielle, avec un assistant IA intégré au produit.

C'est **mon propre projet**. J'en suis le propriétaire, le Product Owner et l'unique développeur ;
la société n'est pas constituée à ce jour. Cela signifie que la conception architecturale,
l'implémentation et l'exploitation sont assumées de bout en bout par la même personne — ce qui est
la contrainte la plus structurante du projet, et la raison pour laquelle tout y est automatisé ou
tracé plutôt que retenu.

Le point qui me paraît le plus intéressant techniquement n'est pas le pipeline de machine learning,
mais **la sécurité des outils exposés au modèle** : chaque outil applique les règles de visibilité
et les gardes d'état de l'application, de sorte que le modèle n'accède jamais qu'aux ressources
autorisées à l'utilisateur qui lui parle. Un assistant agentique qui court-circuiterait ces règles
serait une élévation de privilèges déguisée en fonctionnalité.

## De la conception à l'exploitation

Mon rôle relie les besoins du produit aux contraintes de données et d'infrastructure :
choisir les contrats entre services, organiser les traitements événementiels, puis rendre
les exécutions observables et récupérables. L'interface de composition des modèles et des
stratégies fait le lien entre ce système distribué et les actions de l'utilisateur.

Je distingue le fonctionnement de la plateforme de la validité des prédictions : entraîner
un modèle et exécuter un backtest ne démontrent pas à eux seuls la valeur d'une stratégie.
C'est le rôle des protocoles de recherche, des mesures et des décisions tracées.
