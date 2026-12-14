---
slug: augure
company: Augure
role: Founder, Product Owner and developer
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
  - "I design, build and operate this personal time series research platform using TypeScript, Node.js and Python."
tagline: "I design, build and operate this personal time series research platform using TypeScript, Node.js and Python."
setting: Personal project
codeAccess: Private repository
journey:
  title: The life of a hypothesis
  summary: "Agents propose new features, horizons or architectures. Each idea goes through a devil's advocate, a GPU budget and an evaluation, then a human decides whether it moves to paper trading."
  steps:
    - Hypothesis agent
    - Devil's advocate
    - GPU budget
    - Training
    - Evaluation agent
    - Human approval
    - Paper trading
achievements:
  - theme: AI & agents
    items:
      - "Embedded agentic assistant: tool-calling over 27 tools, streaming; each tool enforces user permissions"
      - "Multi-provider, model selected dynamically: Anthropic, OpenAI, Gemini, Ollama or self-hosted bonsai"
  - theme: Architecture
    items:
      - "Event-driven: ~30 RabbitMQ workers, dead-letter queues, idempotent retries, live WebSocket tracking"
      - "Architecture RFC (169 tracked decisions), typed Prisma → Pydantic contracts checked in CI"
  - theme: ML & data
    items:
      - "TensorFlow/Keras, XGBoost, NVIDIA Triton inference; rolling KPIs, prediction vs actual (4 windows × 14 metrics)"
      - "RSS ingestion: embeddings in pgvector, only new articles summarised; Gemini 3 Flash compared with bonsai"
  - theme: Quality & security
    items:
      - "~3,000 tests (Vitest + Pytest), isolated environments, mutation testing"
      - "Encrypted keys, SSRF protection, JWT + Argon2, least-privilege PostgreSQL roles"
---

Augure is a real-time predictive platform: a TypeScript and Python monorepo of 48
containerised services, event-driven, with an AI assistant built into the product.

This is **my own project**. I am its owner, Product Owner and sole developer; the company is not
incorporated at this stage. It means architectural design, implementation and operations are carried
end to end by the same person — which is the most structuring constraint of the project, and the
reason everything in it is automated or written down rather than remembered.

The part I find most interesting technically is not the machine-learning pipeline but **the security
of the tools exposed to the model**: each tool enforces the application's visibility rules and state
guards, so the model only ever reaches resources the user talking to it is authorised for. An agentic
assistant that bypassed those rules would be a privilege escalation dressed up as a feature.

## From design to operations

My role connects product needs with data and infrastructure constraints: defining service
contracts, organising event-driven processing and making executions observable and recoverable.
The model and strategy composition interface connects the distributed system to user actions.

I distinguish platform operation from predictive validity: training a model and running a
backtest do not, by themselves, establish a strategy's value. Research protocols, measurements
and recorded decisions provide that assessment.
