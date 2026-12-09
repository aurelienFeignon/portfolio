---
slug: askor
company: EVEA Conseil
role: Full-Stack Developer
location: Tours, France · fully remote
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
  - "Strategic “impact factor update” project: lead developer, working with the business experts and the Data Manager; import cut from several hours to a few seconds (profiling, caching, SQL indexes)."
  - "Eco-design Questionnaire module, as lead developer: conditional question tree, formula-based scoring (LaTeX rendering), multi-recipe comparison and export."
  - "Process/Flow module, as lead developer: graphical process editor — finished products, materials, transformation processes or production lines — (React Flow, Zustand), impact calculation with multi-product allocation rules (BOM, end-of-life, KPI) and publication of outputs as reusable products."
  - "Version upgrades: React 18 → 19, PHP 8.3 → 8.5; Symfony 6.4 → 7.4 and API Platform 3 → 4 coming next; unit and functional tests to shorten acceptance testing."
  - Versioning of impact factors and saving of results, so that past scores and models stay available; compression of computation results.
  - "Asynchronous LCA computation engine: Symfony Messenger and a dedicated microservice, message queues, results pushed in real time through Mercure."
  - User groups and fine-grained permissions; “formulas of formulas” for complex calculations.
tagline: Full Stack Developer · LCA software, 1,000+ users
setting: Salaried position · fully remote
codeAccess: Proprietary code
figures:
  - value: '1,000+'
    label: users
  - value: 'h → s'
    label: impact factor import
  - value: '5 years'
    label: on the product
  - value: 'React 19'
    label: and PHP 8.5, upgrades delivered
journey:
  title: The life of an assessment
  summary: "The user models their product; the computation is queued, runs outside the interface, and the result comes back live, ready to be compared with other scenarios."
  steps:
    - Process/Flow modelling
    - API Platform
    - Symfony Messenger queue
    - Computation microservice
    - Result pushed by Mercure
    - Eco-design comparison
achievements:
  - theme: Performance & data
    items:
      - "Impact factor update, as lead developer: import from several hours to a few seconds — profiling, caching, SQL indexes"
      - "Versioned impact factors and saved results: past scores and models stay available; results compressed"
  - theme: Computation & real time
    items:
      - "Asynchronous LCA engine: Symfony Messenger and a dedicated microservice, results pushed by Mercure"
      - "“Formulas of formulas” for complex calculations"
  - theme: Product modules
    items:
      - "Eco-design Questionnaire (lead developer): conditional questions, formula-based scoring rendered in LaTeX, multi-recipe comparison, export"
      - "Process/Flow (lead developer): graphical process editor (finished products, materials, transformations), multi-product allocation (BOM, end-of-life, KPI), outputs published as reusable products"
      - "User groups and fine-grained permissions; direct work with the business experts and the Data Manager"
  - theme: Maintenance & quality
    items:
      - "React 18 → 19, PHP 8.3 → 8.5; Symfony 7.4 and API Platform 4 coming next"
      - "Unit and functional tests to shorten acceptance testing"
---

Askor is a life-cycle assessment (LCA) and eco-design software, developed at EVEA Conseil. It is
delivered as SaaS, in a private cloud and on premises, and has more than 1,000 users.

The core of the product is a **computation engine**: a life-cycle assessment draws on a lot of data
and a lot of rules, and the hard part is not computing it once but recomputing it when a parameter
changes, without blocking the interface. Hence the asynchronous computation: Symfony Messenger
hands the work to a dedicated microservice, and Mercure sends the result back to the screen as soon
as it is ready.

The second structuring point is the **versioning of impact factors**. An assessment result only
makes sense alongside the factors that produced it: changing them without versioning would make two
assessments run six months apart impossible to compare. On the project that updates those factors,
where I was the lead developer, the import went from several hours to a few seconds, after
profiling, caching and adding SQL indexes.

## My scope

I work across the interface and the backend: component library, modelling workflows, business API
and computation chain. React Flow carries the interactive editing, Zustand the interface state, and
PHP with Symfony and API Platform the structure of the backend.

I work directly with the business experts and the Data Manager, and I am the lead developer of
several modules: the eco-design questionnaire, which scores and compares recipes through formulas,
and Process/Flow, where users model finished products, materials or processes to compute their
impacts and publish their outputs as reusable products. I also carry out the product's version upgrades, with the tests that let them
ship without making acceptance testing heavier.
