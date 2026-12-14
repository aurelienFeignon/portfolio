---
slug: askor
featured: true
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
  - "Since October 2021, I’ve worked on ASKOR features across the stack, from data models and APIs to the interface for assessing environmental impacts."
tagline: "Since October 2021, I’ve worked on ASKOR, a SaaS platform for life cycle assessment (LCA) and ecodesign."
setting: Salaried position · fully remote
codeAccess: Proprietary code
figures:
  - value: '1,000+'
    label: users
  - value: '5 years'
    label: on the product
  - value: 'React 19'
    label: and PHP 8.5, upgrades delivered
journey:
  title: The life of an assessment
  summary: "The user models their product; the computation is queued, runs outside the interface, and the result comes back live, ready to be compared with other scenarios."
  steps:
    - ASKOR Process modelling
    - API Platform
    - Symfony Messenger queue
    - Computation microservice
    - Result pushed by Mercure
    - Eco-design comparison
achievements:
  - theme: "My role at EVEA"
    items:
      - "As part of the EVEA team, I turn domain rules into data models, backend logic and user interfaces. I integrate these features into the product and maintain them after release."
  - theme: "Process · Modelling industrial processes"
    items:
      - "One process can use the outputs of another. When an input changes, the calculation needs to carry the results through the graph while accounting for yields, losses and co-products."
      - "I was the lead developer for the Process module. My work spanned the interactive graph editor and its integration with ASKOR’s calculation engine. Keeping the model consistent involves detecting circular dependencies and converting quantities to compatible units."
  - theme: "Questionnaire · Managing changing rules"
    items:
      - "An answer can determine which questions appear next and which validation rules apply. Scoring rules can also vary from one questionnaire to another."
      - "I was the lead developer for the Questionnaire module. I worked on the full workflow, from configuring dynamic forms to integrating responses into LCA calculations. The form engine evaluates visibility conditions, validation rules and configurable scoring criteria. Versioning keeps successive questionnaire definitions distinct."
  - theme: "Quality and maintenance"
    items:
      - "I work on React and PHP upgrades and write unit and functional tests."
      - "I maintain features as the product evolves. In one focused optimisation effort, I helped cut processing time for some imports from several hours to a few seconds."
---

Since October 2021, I’ve worked on ASKOR features across the stack, from data models and APIs to the interface for assessing environmental impacts.
