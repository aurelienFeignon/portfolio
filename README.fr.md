# Aurélien Feignon · Portfolio

[English](README.md) · **Français**

[Voir le portfolio](https://aurelienfeignon.com/fr) · [Découvrir les projets](https://aurelienfeignon.com/fr/projects)

**Software Engineer — Full Stack & Applied AI**

Je développe des logiciels pour des métiers complexes. Les [études de cas ASKOR](https://aurelienfeignon.com/fr/experiences/askor) présentent ma participation chez EVEA à la modélisation de procédés industriels et aux questionnaires paramétrables. Mes projets personnels explorent les systèmes distribués et l’IA appliquée. On peut explorer ces liens sur une carte mère interactive en 3D ou parcourir les mêmes contenus en français et en anglais avec des liens classiques.

Next.js génère les fiches d’expérience et de projet à partir de fichiers Markdown et MDX. Chacune possède sa propre URL et reste lisible sans WebGL. La page Compétences illustre quatre domaines et conserve les cinq familles techniques de la carte. Le PDF du CV est disponible dès l’accueil. La page Contact est rendue à la demande et permet de recevoir le CV par e-mail. La scène 3D utilise React Three Fiber et Three.js.

## Démarrage local

Installez Git, GNU Make et Docker avec Compose v2. Node.js et pnpm s’exécutent dans les conteneurs. Sous WSL2, clonez le dépôt dans `/home` pour que la surveillance des fichiers et le rechargement à chaud fonctionnent.

```bash
git clone https://github.com/aurelienFeignon/portfolio.git
cd portfolio
make doctor
make image
make install
make up
```

Ouvrez [localhost:3000](http://localhost:3000). La racine redirige selon les préférences linguistiques du navigateur. Pour choisir directement une langue, ouvrez [/fr](http://localhost:3000/fr) ou [/en](http://localhost:3000/en).

**Docker rootless.** Avant de construire l’image, copiez [`.env.example`](.env.example) dans `.env` si vous n’avez pas encore de configuration locale. Décommentez `HOST_UID=0` et `HOST_GID=0`, puis vérifiez que `make doctor` affiche `0:0`.

**Adresse du site.** Compose utilise par défaut `http://localhost:3000` en développement et `http://localhost:3001` pour la production locale. Si vous personnalisez `SITE_URL`, gardez la même origine à la construction et à l’exécution. Reconstruisez l’image après chaque changement, car Next.js génère les URL canoniques, les liens entre langues et le sitemap à la construction.

## Modifier le portfolio

1. Modifiez les fichiers correspondants dans [`content/fr/`](content/fr/) et [`content/en/`](content/en/). Chaque langue possède trois dossiers, `experiences/`, `projects/` et `skills/`. Le nom du fichier détermine le slug. Les compétences partagent une page. Sur une expérience, `featured: true` donne la priorité dans la liste et la navigation entre fiches.
2. Lancez `make check-content` pour valider les fiches et `make board` pour régénérer le plan de la carte mère.
3. Vérifiez les deux langues dans le navigateur. La construction de l’image de production valide aussi les fiches et régénère le plan.

## Développement et tests

Lancez `make help` pour afficher toutes les commandes. Le [Makefile](Makefile) définit les étapes de travail en local.

| Commande | Rôle |
| --- | --- |
| `make up-d` / `make down` | Démarrer le serveur en arrière-plan ou l’arrêter en conservant les volumes. |
| `make ps` / `make logs` / `make sh` | Voir les conteneurs, suivre les journaux ou ouvrir un terminal. |
| `make lint` / `make typecheck` | Vérifier le formatage, les imports entre couches et les types TypeScript. |
| `make test` / `make test-watch` | Lancer Vitest une fois ou en mode surveillance. |
| `make coverage` | Exécuter les tests et appliquer les seuils de couverture. |
| `make bundle` | Contrôler le poids du JavaScript initial et l’isolation de la scène 3D. |
| `make e2e` | Exécuter Playwright sur le serveur de développement. |
| `make build` / `make check-image-size` | Construire l’image de production et contrôler sa taille. |
| `make prod-up` / `make prod-down` | Démarrer ou arrêter l’image de production sur le port 3001. |
| `make e2e-prod` / `make lighthouse` | Lancer les tests de bout en bout et les audits Lighthouse sur l’image de production. |
| **`make ci`** | Exécuter tous les contrôles locaux, de la préparation des images à Lighthouse. |

**Attention** — `make reset` supprime les conteneurs et les volumes, y compris les dépendances installées et le cache Next.js.

## Code et documentation

Le [Dockerfile](Dockerfile) fixe l’image Node.js. [`package.json`](package.json) précise les versions de pnpm, Next.js, React et TypeScript. Le [workflow de CI](.github/workflows/ci.yml) vérifie que les deux images Playwright de Docker Compose correspondent à la version du client de test.

| Dossier | Contenu |
| --- | --- |
| [`src/app/`](src/app/) · [`src/proxy.ts`](src/proxy.ts) | Pages et mises en page de l’App Router, choix de la langue. |
| [`src/scene/`](src/scene/) · [`src/ui/`](src/ui/) | Rendu 3D et composants d’interface. |
| [`tests/`](tests/) · [`scripts/`](scripts/) | Suites de tests, outils de construction et contrôles de performance. |
| [`deploy/`](deploy/) | Déploiement sur le VPS et configuration de Caddy. |

Pour aller plus loin

- [Vision](docs/vision.md) · [Feuille de route](docs/roadmap.md) · [Guide du contenu](content/README.md)
- [Architecture](docs/architecture.md) · [Décisions techniques](docs/adr/README.md) · [Conception de la carte mère](docs/carte-mere.md)
- [Stratégie de test](docs/testing-strategy.md) · [Budgets de performance](docs/performance-budget.md)
