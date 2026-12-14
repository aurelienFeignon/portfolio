# Spécification proposée · cadrage validé le 14 décembre 2026

Le lecteur doit pouvoir nommer le métier, la durée d’expérience et un problème résolu, puis vérifier la contribution et accéder au CV sans interaction avec la scène.

| Exigence | Critère observable |
| --- | --- |
| E1 · Identité | Nom et intitulé cible dès l’accueil, cinq ans de développement produit et portée de la prise en charge explicités. Le rôle salarié historique conserve son intitulé. |
| E2 · Orientation | Trois entrées donnent accès en un clic à ASKOR, Augure et Dedale. TypeScript/Node.js apparaît avec un usage identifiable. Contact, CV et navigation documentaire restent utilisables au clavier et sans JS. |
| E3 · Attribution | Le statut est lisible avant le clic dans chaque liste. Les deux cas professionnels décrivent au moins une contrainte, la participation et un comportement concret. Optimisation secondaire. |
| E4 · Preuve | Chaque domaine renvoie à une réalisation. Chaque projet distingue travail propre, élément consultable, état de validation et limite pertinente. Une preuve privée est signalée comme telle. |
| E5 · Continuité | Même information en FR/EN, mêmes chemins et relations 3D, rendu serveur, budgets et contrôles du dépôt préservés. |

## Contraintes de conception

Appliquer les [ADR](adr/README.md) 0001, 0005 et 0009 pour les sources et la compilation, 0002–0004, 0012 et 0016 pour la navigation et la scène, 0010 pour le style. Conserver le parcours ADR-0006 et les environnements 0007/0008. Aucun nouveau service, CMS, modèle de page ou paquet prévu. Tracer la révision de D7 et des choix d’actions D15 si validée. Amender un ADR seulement si sa décision change réellement.

## Arbitrages à rendre avant mise en œuvre

1. Valider l’intitulé anglais commun aux deux langues et la nouvelle accroche, en autorisant l’écart à la reprise mot pour mot du CV D7. Faut-il synchroniser aussi les sources des PDF dans un lot distinct ?
2. Valider deux cas intégrés à l’expérience et une fiche produit courte. Confirmer « ASKOR Process » et « Questionnaire » comme noms publics, et la graphie ASKOR.
3. Accepter le PDF direct en action principale de l’accueil, avec réception par e-mail conservée dans l’en-tête et sur Contact. LinkedIn resterait le contact humain. Souhaitez-vous un autre canal public ?
4. Garder Augure dans les deux collections avec une mention personnelle explicite et conserver les cinq familles de carte sous les quatre domaines de lecture.
5. Confirmer le maintien des compteurs issus du CV comme repères secondaires. Pour toute valeur non reconfirmée, proposer son retrait à la revue, sans chiffre de remplacement.

## Questions métier

- Pour chaque module, quelles parties avez-vous personnellement conçues, développées ou maintenues avec l’équipe ? Le rôle principal mentionné actuellement est-il publiable et sur quel périmètre ?
- Quel exemple anonymisé de procédé et quelle règle conditionnelle peut-on raconter ? Quel comportement attendu a été vérifié et par quel type de test ? Quelles informations ou illustrations doivent rester privées ?
- Parmi les sujets déjà cités dans les fiches (historique des résultats, droits, maintenance), lesquels documenter ensuite ? Pour chacun, préciser besoin utilisateur, période, contribution exacte, contrainte, résultat observable et autorisation de publication.
- Peut-on conserver l’ordre de grandeur du gain d’import et les chiffres produit du CV ? Quelles sources datées peut-on citer ?
- Pour Augure et Dedale, quels protocoles, extraits anonymisés ou résultats peuvent être montrés ? Quels essais utilisent des modèles réels ? Les états déclarés des autres projets sont-ils toujours actuels ?

Sans réponse sur un point factuel, omettre la précision concernée. La validation du cadrage ne vaut pas confirmation de faits métier supplémentaires. Voir [organisation](REFONTE-EDITORIALE-ARCHITECTURE-INFORMATION.md) et [textes](REFONTE-EDITORIALE-CONTENUS-FR-EN.md).
