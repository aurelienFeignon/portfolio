# Audit éditorial du 14 décembre 2026

**Phase 0 · lecture statique.** Après refus SSH, récupération HTTPS de main dans FETCH_HEAD, révision de033aa. Inventaire sur l’archive 9510e26, dont seul renovate.json diffère. La branche ouverte feat/bloc-formation (9ba5e90) et ses modifications locales de Contact, SceneMount, ReadingPanel et deux tests de scène ne constituent pas la base de livraison. AGENTS.md impose une nouvelle récupération avant création de branche. Aucun changement de branche. Aucune mesure en ligne, vérification des dépôts tiers ou exécution de CI dans cet audit.

## Ce qui est livré

Lire les entrées datées de la [roadmap](roadmap.md), les [décisions](adr/README.md) et le [journal de reprise](next-session-prompt.md) avec le code. Les premiers bilans sont historiques.

- Phases 0–4 livrées, 5–7 closes selon les journaux plus récents. Le bureau puis NEXUS ont cédé la place à la [carte mère](carte-mere.md) D14. D15 fixe la composition et D16 retire la scène sous 60rem. P8-25 validée visuellement, P8-26/27 livrées. P8-24 garde des mesures terrain et GPU ouvertes. Le cadre mobile décrit en P8-25 est dépassé.
- Les interactions de phase 9 restent à réévaluer. Contact et la livraison du CV existent déjà, réception réelle consignée en phase 10. #175 intègre la publication de Contact malgré les mentions de branche tampon. Les garde-fous des phases 11–15 existent en partie, sans preuve de clôture globale par la seule présence du site en production.
- La branche ouverte n’a que l’ancien README. Sur main, #177 documente en anglais et français Docker, la génération de carte, les tests et le parcours sans WebGL. Nuancer « chaque fiche possède sa propre URL » et le rôle du nom de fichier pour les compétences, ainsi que la génération statique pour Contact. Le résumé reste centré sur le full stack. Ne pas réintroduire les instructions de déploiement antérieures à Cloudflare Tunnel.

## Inventaire et écarts

Chemins relatifs à la racine. L représente fr ou en. App Router sous src/app/[locale], proxy et src/routing pour négociation, chemins et manifeste. Les deux arbres content/L ont les mêmes 61 noms de fichiers chacun. Cette comparaison ne prouve pas l’équivalence des textes.

| Surface | Source et rendu actuels | Écart ou dépendance |
| --- | --- | --- |
| /L | (home)/page.tsx, home.module.css, key-figures.ts, ReadingPanel, SceneFrame, SectionGuide, section-links.ts | H1 au nom, surtitre Full Stack et agents LLM, intro D7 issue du CV, quatre compteurs D15, CV par Contact, LinkedIn et GitHub. Ni cas métier direct ni parcours backend évident. Préserver les tuiles corrigées en #162. |
| /L/experiences | ExperienceList puis EducationList (#171), deux fiches .md | L’index transmet rôle, entreprise, lieu et dates, sans setting. Augure peut passer pour un deuxième emploi. |
| /L/experiences/{askor,augure} | [slug]/page.tsx, DateRange, DetailFigures, DetailJourney, DetailAchievements, TechnologySection, colonne latérale et fiche suivante | Le corps Markdown n’est pas affiché. achievements masque la liste highlights mais highlights[0] reste la description SEO. L’import domine résumé, chiffre et premier thème. Augure ouvre sur des volumes. |
| /L/projects et /L/projects/[slug] | Huit .mdx, EntityList reçoit titre et summary sans type. Le détail rend summary, Prose, technologies, origine et navigation suivante. | ASKOR professionnel, debian-host-audit open source, six personnels. Les résumés servent aussi au partage. ASKOR et Augure doublent les expériences. Distinguer usage du produit et travail personnel. |
| /L/skills | 51 .md, SkillList, listes nommées skills-category, puces sans liens | 3 language, 17 framework, 6 tooling, 13 infrastructure, 12 practice. Aucune page par compétence. Les relations technologies existent dans les fiches. |
| /L/contact et PDF | contact/page.tsx, actions.ts, src/features/resume, public/resume/cv-{fr,en}.pdf | Rendu à la demande, formulaire sans JS, Mailjet, protections et lien PDF déjà disponible. C’est une demande de CV, pas une messagerie. Confidentialité sous /fr/confidentialite et /en/privacy. |
| Traduction | src/i18n/messages/{fr,en}.ts, index.ts, src/content/{schemas,integrity,repository.ts}, Markdown et MDX | FR définit le type. Le test messages.test.ts tolère seulement site.name et skills.categories.infrastructure identiques. D7 mentionne désormais des projets malgré la règle séparant interface et fiches. Éviter toute nouvelle duplication. |
| Référencement | src/seo, app/sitemap.ts, robots.ts, [locale]/structured-data.ts, opengraph-image.tsx | Person utilise jobTitle et les compétences featured, fil d’Ariane sur les fiches. L’image reprend site.description. Le titre professionnel actuel est plus étroit que la cible. Contact est au sitemap, issues exclues de l’index. |
| Immersion | src/scene/{capability,components,state,generated}, scripts, src/ui/reading-panel.tsx | Plans et étiquettes par langue. Famille et niveau déterminent les puces, dates et relations influencent la disposition. Navigation par URL, DOM unique. Changer les familles toucherait aussi couleurs, géométrie et interactions. |

Les tests sont répartis entre tests/unit, components, integration, e2e et resume-e2e. Makefile, Vitest, Playwright et scripts de contrôle complètent la [stratégie](testing-strategy.md). Le [budget](performance-budget.md) §4.6 rapporte historiquement 128,6 Ko partagés et 20,6 Ko par route. Ce ne sont pas des mesures de cette révision. Voir la [qualification](REFONTE-EDITORIALE-VALIDATION.md) pour les seuils et les contrôles manquants.

## Risques prioritaires

1. Attribution et confidentialité. Les deux supports ASKOR revendiquent un rôle principal. Le brief confirme une participation. Appliquer la formulation prudente partout, corps non rendu compris. Aucun détail interne supplémentaire.
2. Divergence entre résumé SEO, texte visible, CV et compteurs. Relire les quatre ensemble avant diffusion. Traiter les cinq ans comme une valeur datée.
3. Régression de la scène ou du mobile par modification des catégories ou surcharge du premier écran. Conserver les familles et comparer les captures avant/après.
4. Perte de travaux en cours par confusion entre les branches. Isoler la livraison selon le [plan](REFONTE-EDITORIALE-PLAN.md).
