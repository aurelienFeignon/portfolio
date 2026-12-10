/**
 * Dictionnaire d'interface — français (P3-04).
 *
 * **Le français est la référence** : `Messages` est dérivé de ce fichier, et
 * toute autre locale doit s'y conformer. Une clé oubliée en anglais est une
 * **erreur de compilation**, pas une chaîne vide découverte en production
 * (`architecture.md` §4.3).
 *
 * Ce qui vit ici : les **chaînes d'interface** — libellés de navigation, textes
 * de repères, gabarits de métadonnées. Ce qui n'y vit jamais : le contenu
 * éditorial, qui est en Markdown (CF-09, ADR-0001). La frontière est nette et
 * vérifiable — si une phrase parle d'une expérience ou d'un projet en
 * particulier, elle est du contenu, et sa place est dans `content/`.
 *
 * Pas d'`as const` : le type dérivé doit être `string`, sinon l'anglais devrait
 * porter les **mêmes littéraux** que le français pour compiler.
 *
 * **Aucune clé n'est écrite en prévision d'un usage.** Une clé traduite que rien
 * ne rend est un coût de traduction sans contrepartie, et elle laisse croire que
 * le besoin est traité. Deux d'entre elles (`language.current`, `nav.home`) ont
 * été retirées en revue pour cette raison : la première parce qu'`aria-current`
 * porte déjà l'information à un lecteur d'écran, la seconde parce qu'il n'y avait
 * pas de lien d'accueil dans la navigation.
 *
 * P4-02 a ajouté ce lien sans faire revenir `nav.home` : c'est **la marque** qui
 * ramène à l'accueil, et son libellé est `site.name`. Un second lien
 * « Accueil » aurait doublé la cible et sa lecture par les technologies
 * d'assistance.
 */
export const fr = {
  skipToContent: 'Aller au contenu principal',

  projectRepository: 'Voir le code sur GitHub',

  nav: {
    label: 'Navigation principale',
    /**
     * Le bouton de l'en-tête (D15) : il mène à la page de contact, qui ENVOIE le CV par
     * e-mail — d'où « Recevoir » et non « Télécharger », qui promettrait un fichier
     * (WCAG 2.4.4). Sous 60rem, seul `short` reste visible ; `lead` reste dans le nom
     * accessible, qui contient donc toujours le texte visible (WCAG 2.5.3).
     */
    resume: { lead: 'Recevoir le', short: 'CV' },
  },

  site: {
    /**
     * Identité de marque, tranchée à l'ouverture de la Phase 4
     * (`phase-4-log.md` §3.1) : c'est le nom que cherche un recruteur, celui du
     * domaine, et celui qui deviendra le suffixe du gabarit de titre en P4-08.
     *
     * Sert au libellé de la marque dans l'en-tête, au `h1` de l'accueil et au
     * titre de la page. **Nom propre, donc identique en anglais** — c'est
     * l'unique égalité que le test de non-régression des dictionnaires tolère.
     */
    name: 'Aurélien Feignon',
    description:
      'Portfolio de développeur Full-Stack : expériences professionnelles, projets et compétences.',
    /**
     * ⭐⭐ **L'accroche de l'accueil — décision D7, tranchée le 2026-08-16.**
     *
     * P4-03 avait refusé d'en écrire une, et c'était juste : une prose sur le
     * parcours d'Aurélien rédigée par une session est une **affirmation sur
     * quelqu'un** que personne ne tient de lui. L'accueil affichait donc
     * `site.description`, qui est une méta-description — exact, et insuffisant.
     *
     * Ce texte-ci ne vient pas d'une session : c'est le **profil du CV**, mot
     * pour mot, dans le document que le site distribue déjà en PDF depuis la
     * Phase 2. Il n'y a donc rien d'inventé, et les deux canaux disent la même
     * chose.
     *
     * ⚠️ **Pourquoi une clé de dictionnaire et non un fichier de `content/`.**
     * La règle opérationnelle de ce fichier est écrite plus haut : « si une
     * phrase parle d'une expérience ou d'un projet **en particulier**, elle est
     * du contenu ». Celle-ci ne nomme ni l'un ni l'autre — elle décrit la
     * personne. Un type de contenu « personne » coûterait un schéma, un gate,
     * des fixtures et une route pour un texte unique.
     * **Déclencheur de réouverture** : le jour où ce texte doit porter du
     * balisage — un lien, une emphase, un second paragraphe —, sa place devient
     * `content/`, et le type manquant devra exister.
     */
    intro:
      'Développeur Full Stack orienté IA appliquée, 5 ans d’expérience. Je mets des LLM en production avec les garde-fous qui vont avec : tool-calling, multi-fournisseurs, évaluation, budget et validation humaine. Chez EVEA Conseil depuis 2021 (Symfony, React, 100 % télétravail) et porteur d’Augure, plateforme prédictive multi-agents.',
    /**
     * Intitulé de poste, émis par le `Person` des données structurées (P4-09).
     *
     * ⚠️ **Ce n'est pas une affirmation neuve** — et c'est ce qui autorise à
     * l'écrire ici. « développeur Full-Stack » est déjà publié dans
     * `description` ci-dessus, sur chaque page du site, depuis P3-06. Cette clé
     * ne fait que le rendre **lisible par une machine** au lieu de le laisser
     * enfoui dans une phrase.
     *
     * Un intitulé de poste déduit du contenu aurait été le mauvais chemin : deux
     * expériences sont en cours, et rien ne dit laquelle décrit le métier.
     *
     * ⛔ **Jamais « Senior »** (D15, 2026-12-04, décision de l'utilisateur) : le
     * mot est retiré de cette clé et de `intro`, et le CV mis à jour par
     * l'utilisateur ne le porte plus. L'alignement sur le CV (2026-08-16) tient
     * toujours : c'est le CV qui a changé.
     */
    jobTitle: 'Développeur Full Stack',
    /**
     * Gabarit de titre (P4-08). `%s` est l'emplacement que Next remplit avec le
     * titre de la page — la convention vient de lui, pas de nous.
     *
     * Il est **dans le dictionnaire** et non écrit en dur parce que le
     * séparateur est une décision typographique par langue : le tiret cadratin
     * entouré d'espaces est français, un anglophone écrit souvent un tiret demi
     * ou une barre verticale. Le nom, lui, est un nom propre et ne bouge pas.
     */
    titleTemplate: '%s — Aurélien Feignon',
  },

  /**
   * L'accueil de la refonte (D15, P8-19), d'après `maquettes/Main.dc.html`.
   *
   * ⭐ Les chiffres clés sont ceux du CV de l'utilisateur, confirmés par lui (D15). Leurs
   * valeurs, communes aux deux langues, vivent dans `src/app/[locale]/(home)/key-figures.ts` ;
   * ici, le libellé et, s'il y a lieu, le gabarit d'affichage (`{n}`, la valeur formatée selon
   * la locale). Sans gabarit, le nombre seul.
   */
  home: {
    eyebrow: 'Développeur Full Stack · Agents LLM',
    figures: {
      years: { label: 'en production', template: '{n} ans' },
      askorUsers: { label: 'utilisateurs Askor', template: '+{n}' },
      agentTools: { label: 'outils agentiques' },
      tests: { label: 'tests automatisés' },
    },
  },

  sections: {
    experiences: {
      name: 'Expériences',
      description: 'EVEA Conseil, Augure : postes et réalisations.',
      tagline: 'Postes et missions',
    },
    projects: {
      name: 'Projets',
      description: 'Augure, Dedale, outils open source.',
      tagline: 'Applications et open source',
    },
    skills: {
      name: 'Compétences',
      description: 'Stack, IA, infrastructure, pratiques.',
      tagline: 'Stack et architecture',
    },
  },

  /** Affiché à la place d'une date de fin quand l'entité est en cours (P2-06). */
  ongoing: 'En cours',

  /**
   * Le lien qui ramène à l'accueil — la vue d'ensemble de la carte mère.
   * Il est un lien ordinaire : sans scène, il mène à l'accueil, rien de plus.
   */
  overview: 'Vue d’ensemble',

  /** Titres des blocs d'une fiche d'expérience (P4-04). */
  experience: {
    highlights: 'Réalisations',
    /** La colonne latérale d'une fiche (D15, P8-22), sur le modèle de la maquette « Augure ». */
    facts: {
      label: 'En bref',
      role: 'Rôle',
      period: 'Période',
      setting: 'Cadre',
      codeAccess: 'Code',
      next: 'Expérience suivante',
    },
  },

  /**
   * Le bloc « Formation » de la page Expériences, repris mot pour mot du CV. Une
   * donnée d'interface et non une entité de `content/` : deux diplômes, sans
   * fiche à ouvrir.
   */
  education: {
    heading: 'Formation',
    items: [
      {
        title: 'Concepteur Développeur d’Applications',
        year: 2022,
        school: 'École ENI',
        level: 'RNCP 6 (Bac+3/4)',
      },
      {
        title: 'Développeur Web et Web Mobile',
        year: 2021,
        school: 'École ENI',
        level: 'RNCP 5 (Bac+2)',
      },
    ],
  },

  /** La colonne latérale d'une fiche de projet (P8-27), sur le modèle de la fiche d'expérience. */
  project: {
    facts: {
      label: 'En bref',
      setting: 'Cadre',
      period: 'Période',
      origin: 'Origine',
      code: 'Code',
      next: 'Projet suivant',
      types: {
        personal: 'Projet personnel',
        professional: 'Projet professionnel',
        'open-source': 'Logiciel libre',
      },
    },
  },

  /** Titres des groupes de la page Compétences (P4-06). */
  skills: {
    categories: {
      language: 'Langages',
      /**
       * « et bibliothèques » n'est pas un ornement : la catégorie porte aussi
       * Zustand, React Flow ou Mercure, qui ne sont pas des frameworks. Le
       * libellé plus juste se trouve être aussi le libellé traduisible — «
       * Frameworks » seul aurait été identique en anglais.
       */
      framework: 'Frameworks et bibliothèques',
      tooling: 'Outillage',
      infrastructure: 'Infrastructure',
      practice: 'Pratiques',
    },
  },

  /** Page introuvable (P4-07). Servie par réécriture du proxy, jamais liée. */
  notFound: {
    title: 'Page introuvable',
    message:
      'Cette adresse ne correspond à aucune page du site. Elle a peut-être changé, ou comporte une faute de frappe.',
    elsewhere: 'Ou reprendre par une section :',
  },

  /**
   * Le message qui porte le CV (P10-07). **Entièrement fixe** : rien de la saisie n'y entre, seul le
   * destinataire varie (ADR-0006, anti-relais). Envoyé dans la langue de la page de la demande.
   */
  resumeEmail: {
    subject: 'Le CV d’Aurélien Feignon',
    text: [
      'Bonjour,',
      '',
      'Vous trouverez ci-joint mon CV, au format PDF, comme demandé depuis mon portfolio.',
      '',
      'Si vous n’êtes pas à l’origine de cette demande, ignorez simplement ce message : aucune autre ne suivra.',
      '',
      'Aurélien Feignon',
    ].join('\n'),
    attachmentName: 'CV-Aurelien-Feignon.pdf',
  },

  /**
   * Demande du CV par e-mail (P10-06). Page rendue à la demande, ni liée ni au sitemap tant que
   * l'envoi réel n'est pas validé (P10-07).
   *
   * ⛔ Les issues taisent ce qui révélerait un tiers : une adresse qui a déjà reçu le CV reçoit
   * le même message qu'un premier envoi (`architecture.md` §6).
   */
  contact: {
    title: 'Recevoir mon CV',
    description: 'Recevoir le CV d’Aurélien Feignon par e-mail.',
    intro: 'Indiquez votre adresse : le CV vous est envoyé par e-mail, au format PDF.',
    emailLabel: 'Adresse e-mail',
    submit: 'Recevoir le CV',
    notice:
      'Votre adresse sert uniquement à cet envoi ; elle transite par notre prestataire d’e-mail et n’est pas conservée par ce site.',
    download: {
      prompt: 'Vous préférez le télécharger directement ?',
      label: 'CV au format PDF',
    },
    honeypotLabel: 'Ne remplissez pas ce champ',
    outcomes: {
      sent: 'C’est noté : le CV arrive d’ici quelques minutes. Rien en vue ? Jetez un œil aux indésirables.',
      invalid: 'Cette adresse e-mail n’est pas valide. Vérifiez-la et réessayez.',
      limited: 'Trop de demandes depuis votre connexion. Réessayez un peu plus tard.',
      unavailable: 'L’envoi est momentanément indisponible. Réessayez plus tard.',
    },
  },

  // P10-18 : la page de confidentialité. Texte validé par l'utilisateur le 2026-12-01 ; aucun
  // prestataire n'y est nommé (le RGPD n'exige que leur catégorie).
  privacy: {
    title: 'Confidentialité',
    description: 'Ce que ce site fait de vos données, et comment exercer vos droits.',
    linkLabel: 'Confidentialité',
    intro: 'Ce site ne dépose aucun cookie de mesure d’audience et ne suit pas votre navigation.',
    resume: {
      heading: 'Demande du CV par e-mail',
      body: 'L’adresse que vous saisissez sert uniquement à vous envoyer le CV que vous demandez. Elle est transmise à notre prestataire d’envoi d’e-mails, établi dans l’Union européenne, qui la conserve dans son journal d’envoi selon sa propre politique. Ce site ne l’enregistre pas : pour limiter les abus, il n’en garde qu’une empreinte chiffrée, en mémoire, pendant 24 heures au plus.',
    },
    hosting: {
      heading: 'Hébergement et sécurité',
      body: 'Le site est hébergé en Allemagne. Le trafic passe par un service de protection et de mise en cache, qui traite votre adresse IP pour acheminer les pages et bloquer les attaques. Votre adresse IP sert aussi, pendant 24 heures au plus et en mémoire seulement, à limiter les demandes répétées.',
    },
    rights: {
      heading: 'Responsable et droits',
      controller: 'Responsable du traitement : Aurélien Feignon.',
      request: 'Vous pouvez demander l’accès à vos données ou leur effacement en écrivant à',
      complaint: 'Vous pouvez aussi adresser une réclamation à la CNIL :',
    },
  },

  /**
   * Frontières d'erreur (P4-07).
   *
   * ⛔ **Aucun détail de la panne n'est affiché**, et c'est une décision, pas un
   * oubli : le message d'une exception peut porter un chemin de fichier ou une
   * valeur d'environnement (`vision.md` §5.4, « messages d'erreur neutres »).
   * Ce que le visiteur peut faire tient en deux gestes, et ils sont ici.
   */
  error: {
    title: 'Une erreur est survenue',
    message:
      'La page n’a pas pu s’afficher. Réessayer suffit parfois ; sinon, l’accueil reste accessible.',
    retry: 'Réessayer',
  },

  /**
   * Le retour à l'accueil — **une seule clé**, partagée par la page introuvable
   * et par les frontières d'erreur. Deux clés de même valeur seraient deux
   * traductions à maintenir d'accord pour la même phrase.
   */
  backHome: 'Retour à l’accueil',

  /** Titre du bloc « pile technique », commun aux deux types de fiche (P4-05). */
  technologies: 'Technologies',

  /** Listes vides — une locale peut ne pas encore traduire une section (R-07). */
  empty: 'Rien à afficher dans cette langue pour le moment.',
}

export type Messages = typeof fr
