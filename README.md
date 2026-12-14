# Aurélien Feignon · Portfolio

**English** · [Français](README.fr.md)

[Visit the portfolio](https://aurelienfeignon.com/en) · [Explore the projects](https://aurelienfeignon.com/en/projects)

**Software Engineer — Full Stack & Applied AI**

I build software for complex business processes. The [ASKOR case studies](https://aurelienfeignon.com/en/experiences/askor) cover my work on industrial process modelling and configurable questionnaires at EVEA. My personal projects explore distributed systems and applied AI. You can follow those connections through an interactive 3D motherboard or browse the same content in English and French using standard links.

Next.js builds experience and project pages from Markdown and MDX. Each has a dedicated URL and works without WebGL. The skills page links four areas of practice to examples and keeps the five technical categories used by the 3D map. The homepage offers a direct PDF download. The contact page renders on demand and can send the résumé by email. The 3D scene uses React Three Fiber and Three.js.

## Run locally

Install Git, GNU Make and Docker with Compose v2. Node.js and pnpm run inside containers. On WSL2, clone under `/home` to keep file watching and hot reload working.

```bash
git clone https://github.com/aurelienFeignon/portfolio.git
cd portfolio
make doctor
make image
make install
make up
```

Open [localhost:3000](http://localhost:3000). The root URL redirects according to your browser’s language preferences. To choose a language directly, open [/en](http://localhost:3000/en) or [/fr](http://localhost:3000/fr).

**Rootless Docker.** Before building, copy [`.env.example`](.env.example) to `.env` if you have no local configuration. Uncomment `HOST_UID=0` and `HOST_GID=0`, then check that `make doctor` reports `0:0`.

**Site URL.** Compose defaults to `http://localhost:3000` for development and `http://localhost:3001` for the local production build. If you override `SITE_URL`, use the same origin at build time and runtime. Rebuild after changing it because Next.js embeds canonical URLs, language alternates and sitemap entries during the build.

## Edit the portfolio

1. Edit the matching files in [`content/en/`](content/en/) and [`content/fr/`](content/fr/). Each language has three directories, `experiences/`, `projects/` and `skills/`. The filename determines the slug. Skills share one page. Set `featured: true` on an experience to place it first in the list and the next-entry navigation.
2. Run `make check-content` to validate the entries and `make board` to regenerate the motherboard layout.
3. Check both languages in the browser. The production build also validates the content and regenerates the layout.

## Development and testing

Run `make help` for the full list of commands. The [Makefile](Makefile) defines the local workflow.

| Command | Purpose |
| --- | --- |
| `make up-d` / `make down` | Start development in the background or stop it, keeping volumes. |
| `make ps` / `make logs` / `make sh` | Inspect containers, follow logs or open a shell. |
| `make lint` / `make typecheck` | Check formatting, import boundaries and TypeScript types. |
| `make test` / `make test-watch` | Run Vitest once or in watch mode. |
| `make coverage` | Run tests and enforce coverage thresholds. |
| `make bundle` | Check initial JavaScript size and 3D scene isolation. |
| `make e2e` | Run Playwright against the development server. |
| `make build` / `make check-image-size` | Build the production image and check its size. |
| `make prod-up` / `make prod-down` | Start or stop the production image on port 3001. |
| `make e2e-prod` / `make lighthouse` | Run end-to-end tests and Lighthouse audits against the production build. |
| **`make ci`** | Run the full local checks, from image setup through Lighthouse. |

**Warning** — `make reset` removes containers and volumes, including installed dependencies and the Next.js cache.

## Code and documentation

The [Dockerfile](Dockerfile) pins the Node.js image. [`package.json`](package.json) specifies pnpm, Next.js, React and TypeScript versions. The [CI workflow](.github/workflows/ci.yml) checks that both Docker Compose images for Playwright match the test client.

| Path | What to look for |
| --- | --- |
| [`src/app/`](src/app/) · [`src/proxy.ts`](src/proxy.ts) | App Router pages, layouts and language negotiation. |
| [`src/scene/`](src/scene/) · [`src/ui/`](src/ui/) | 3D rendering and interface components. |
| [`tests/`](tests/) · [`scripts/`](scripts/) | Test suites, build tools and performance checks. |
| [`deploy/`](deploy/) | VPS deployment and Caddy configuration. |

Further reading in French

- [Vision](docs/vision.md) · [Roadmap](docs/roadmap.md) · [Content guide](content/README.md)
- [Architecture](docs/architecture.md) · [Decision records](docs/adr/README.md) · [Motherboard design](docs/carte-mere.md)
- [Testing strategy](docs/testing-strategy.md) · [Performance budgets](docs/performance-budget.md)
