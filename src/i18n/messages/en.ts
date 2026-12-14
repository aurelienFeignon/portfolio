/**
 * Dictionnaire d'interface — anglais (P3-04).
 *
 * L'annotation `: Messages` est le mécanisme de complétude : une clé manquante
 * ou une clé en trop **ne compile pas**. Aucun test n'est nécessaire pour cela,
 * et aucun ne pourrait le faire aussi tôt — `tsc` échoue avant que la suite ne
 * démarre (`architecture.md` §4.3).
 */
import type { Messages } from './fr.ts'

export const en: Messages = {
  skipToContent: 'Skip to main content',

  projectRepository: 'View source on GitHub',

  nav: {
    label: 'Main navigation',
    resume: { lead: 'Get my', short: 'résumé' },
  },

  site: {
    /** Nom propre : identique au français, et c'est voulu (P4-02). */
    name: 'Aurélien Feignon',
    description:
      'Aurélien Feignon, full-stack software engineer working on business applications, distributed systems and applied AI.',
    intro:
      'I build reliable software for complex business problems. For the past five years, I’ve built features for a SaaS platform used in science and industry, from data modelling and API design to user interfaces and production releases. My personal projects explore distributed systems and applied AI.',
    jobTitle: 'Software Engineer — Full Stack & Applied AI',
    /**
     * La barre verticale est le séparateur usuel d'un titre de page en anglais,
     * là où le français emploie le tiret cadratin entouré d'espaces. Ce n'est
     * pas une différence inventée pour satisfaire le test de non-régression :
     * c'est la formulation idiomatique de chaque langue, cherchée **d'abord**,
     * comme la règle de P4-04 §9.3 le demande.
     */
    titleTemplate: '%s | Aurélien Feignon',
  },

  home: {
    download: 'Download résumé (PDF)',
    figures: {
      years: { label: 'in production', template: '{n} years' },
      askorUsers: { label: 'ASKOR users', template: '{n}+' },
      agentTools: { label: 'agentic tools' },
      tests: { label: 'automated tests' },
    },
  },

  sections: {
    experiences: {
      name: 'Experience',
      description: 'From data models to the interface of an industrial SaaS platform.',
      tagline: 'Roles and assignments',
    },
    projects: {
      name: 'Projects',
      description: 'Distributed services and agents in TypeScript and Node.js.',
      tagline: 'Apps and open source',
    },
    skills: {
      name: 'Skills',
      description: 'Applied AI, hybrid search and source citations.',
      tagline: 'Stack and architecture',
    },
  },

  ongoing: 'Present',

  overview: 'Overview',

  experience: {
    highlights: 'Highlights',
    facts: {
      label: 'At a glance',
      role: 'Role',
      period: 'Period',
      setting: 'Setting',
      codeAccess: 'Source code',
      next: 'Next experience',
    },
  },

  education: {
    heading: 'Education',
    items: [
      {
        title: 'Application Designer & Developer',
        year: 2022,
        school: 'ENI School',
        level: 'EQF level 6 (Bachelor)',
      },
      {
        title: 'Web & Mobile Web Developer',
        year: 2021,
        school: 'ENI School',
        level: 'EQF level 5',
      },
    ],
  },

  project: {
    facts: {
      label: 'At a glance',
      setting: 'Setting',
      period: 'Period',
      origin: 'Origin',
      code: 'Source code',
      next: 'Next project',
      types: {
        personal: 'Personal project',
        professional: 'Professional project',
        'open-source': 'Open source',
      },
    },
  },

  skills: {
    domains: {
      software: {
        title: 'Software engineering',
        description:
          'Domain modelling, APIs, React interfaces and end-to-end testing with Next.js and Three.js.',
      },
      backend: {
        title: 'Backend & architecture',
        description:
          'Graphs and calculation engines in PHP and Symfony. TypeScript and Node.js services with PostgreSQL, RabbitMQ and Redis.',
      },
      ai: {
        title: 'Applied AI',
        description:
          'Agents and tool calling, hybrid search and RAG, model training, evaluation and inference in Python.',
      },
      operations: {
        title: 'Infrastructure & reliability',
        description:
          'Linux and Docker deployments, CI/CD automation, monitoring and security checks.',
      },
    },
    categories: {
      language: 'Languages',
      framework: 'Frameworks & libraries',
      tooling: 'Tooling',
      /**
       * Identique au français, et c'est le mot juste dans les deux langues —
       * la seconde exception du test de non-régression des dictionnaires, après
       * le nom propre `site.name`. Le forcer à différer aurait dégradé le
       * libellé pour satisfaire un test.
       */
      infrastructure: 'Infrastructure',
      practice: 'Practices',
    },
  },

  notFound: {
    title: 'Page not found',
    message:
      'This address does not match any page on the site. It may have moved, or contain a typo.',
    elsewhere: 'Or start from a section:',
  },

  resumeEmail: {
    subject: 'Aurélien Feignon’s résumé',
    text: [
      'Hello,',
      '',
      'Please find my résumé attached as a PDF, as requested from my portfolio.',
      '',
      'If you did not make this request, simply ignore this message: no other will follow.',
      '',
      'Aurélien Feignon',
    ].join('\n'),
    attachmentName: 'Resume-Aurelien-Feignon.pdf',
  },

  contact: {
    title: 'Get my résumé',
    description: 'Receive Aurélien Feignon’s résumé by email.',
    intro: 'Enter your address: the résumé is sent to you by email, as a PDF.',
    emailLabel: 'Email address',
    submit: 'Send me the résumé',
    notice:
      'Your address is used only for this email; it passes through our email provider and is not stored by this site.',
    download: {
      prompt: 'Prefer to download it directly?',
      label: 'Résumé as a PDF',
    },
    honeypotLabel: 'Leave this field empty',
    outcomes: {
      sent: 'Got it: the résumé will arrive within a few minutes. Nothing yet? Check your spam folder.',
      invalid: 'This email address is not valid. Please check it and try again.',
      limited: 'Too many requests from your connection. Please try again a little later.',
      unavailable: 'Sending is temporarily unavailable. Please try again later.',
    },
  },

  privacy: {
    title: 'Privacy',
    description: 'What this site does with your data, and how to exercise your rights.',
    linkLabel: 'Privacy',
    intro: 'This site sets no analytics cookies and does not track your browsing.',
    resume: {
      heading: 'Requesting the résumé by email',
      body: 'The address you enter is used only to send you the résumé you ask for. It is passed to our email delivery provider, based in the European Union, which keeps it in its delivery log under its own policy. This site does not store it: to prevent abuse, it keeps only a hashed fingerprint of it, in memory, for 24 hours at most.',
    },
    hosting: {
      heading: 'Hosting and security',
      body: 'The site is hosted in Germany. Traffic goes through a protection and caching service, which processes your IP address to deliver pages and block attacks. Your IP address is also used, for 24 hours at most and in memory only, to limit repeated requests.',
    },
    rights: {
      heading: 'Data controller and your rights',
      controller: 'Data controller: Aurélien Feignon.',
      request: 'You can ask to access or erase your data by writing to',
      complaint:
        'You can also lodge a complaint with the CNIL, the French data protection authority:',
    },
  },

  error: {
    title: 'Something went wrong',
    message:
      'This page could not be displayed. Trying again sometimes helps; otherwise the home page is still there.',
    retry: 'Try again',
  },

  backHome: 'Back to the home page',

  /** Titre du bloc « pile technique », commun aux deux types de fiche (P4-05). */
  technologies: 'Tech stack',

  empty: 'Nothing to show in this language yet.',
}
