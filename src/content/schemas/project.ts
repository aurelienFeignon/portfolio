/**
 * Frontmatter d'un projet — `architecture.md` §3.4 (P2-02).
 *
 * `strictObject` : une clé inconnue est une **erreur**, pas un champ ignoré.
 * C'est ce qui attrape `feature: true` écrit pour `featured: true` — la faute la
 * plus coûteuse du lot, puisqu'elle ne casse rien et produit simplement un site
 * faux.
 */
import { z } from 'zod'

import {
  PERIOD_ORDER_ERROR,
  detailExtrasShape,
  isPeriodOrdered,
  isoDateSchema,
  nonEmptyTextSchema,
  slugSchema,
  technologiesSchema,
} from './common.ts'

export const projectFrontmatterSchema = z
  .strictObject({
    /** Doit correspondre au nom du fichier ; la divergence est vérifiée au chargement (P2-04). */
    slug: slugSchema,
    title: nonEmptyTextSchema,
    /**
     * Sert aussi de `meta description` (`architecture.md` §9). Les bornes ne sont
     * pas décoratives : un résumé vide est un défaut de référencement livré en
     * production, et au-delà de 300 caractères ce n'est plus un résumé.
     */
    summary: nonEmptyTextSchema.min(20, 'est trop court pour servir de description').max(300),
    type: z.enum(['personal', 'professional', 'open-source']),
    /**
     * Absent vaut « non mis en avant ». Un défaut sûr, qui ne ment pas : oublier
     * ce champ ne peut pas faire remonter un projet par accident.
     *
     * ⚠️ **Aucune vue ne le lit** (le seul lecteur, `getFeaturedProjects`, n'a
     * jamais eu d'appelant et a été retiré le 2026-11-11). Il reste parce que le
     * contenu le porte ; le retirer ou le rebrancher est une décision de contenu.
     */
    featured: z.boolean().default(false),
    /**
     * Le projet qui tient le processeur central de la carte mère
     * (`docs/carte-mere.md` §6). ⭐ **Indépendant de `featured`** : être mis en
     * avant dans les listes ne fait pas d'un projet le centre de la scène, et
     * inversement. Au plus un par locale — le gate d'intégrité le vérifie, un
     * schéma ne voit qu'un fichier.
     */
    primary: z.boolean().default(false),
    /**
     * Le slug de l'expérience où le projet est né : il se branche sur le tronçon
     * de cet employeur dans le bus de la carte mère. Absent : le projet ne se
     * branche pas. ⭐ Indépendant du `type` — un projet `personal` peut naître
     * d'une expérience. Son existence est vérifiée par le gate, comme les
     * `technologies`.
     */
    experience: slugSchema.optional(),
    technologies: technologiesSchema,
    ...detailExtrasShape,
    startedAt: isoDateSchema,
    /** Absent ⇒ projet toujours en cours (dérivation en P2-06). */
    endedAt: isoDateSchema.optional(),
    links: z
      .strictObject({
        repository: z.url('doit être une URL absolue').optional(),
        demo: z.url('doit être une URL absolue').optional(),
      })
      .optional(),
    /**
     * Les dimensions sont obligatoires avec l'image : c'est ce qui permet de
     * réserver la place et de ne pas provoquer de décalage de mise en page
     * (budget CLS ≤ 0,05, `performance-budget.md` §2).
     */
    cover: z
      .strictObject({
        src: z.string().startsWith('/', 'doit être un chemin absolu servi par le site'),
        alt: nonEmptyTextSchema,
        width: z.int().positive(),
        height: z.int().positive(),
      })
      .optional(),
  })
  .refine(isPeriodOrdered, PERIOD_ORDER_ERROR)
