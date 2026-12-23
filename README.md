<!-- markdownlint-disable MD013 MD033 MD041 -->

<p align="center">
  <img src="https://raw.githubusercontent.com/flisk-sh/create-flisk/HEAD/docs/readme-hero.svg" alt="Flisk stack landscape" width="100%" style="max-width: 100%;">
</p>

<p align="center">
  <a href="#run-it">Run it</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="#what-this-is">What this is</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="#inside-the-page">Inside the page</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="#ship-it">Ship it</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://github.com/flisk-sh/flisk-cli">Flisk CLI</a>
</p>

<br>

## Forge Flisk

`create-flisk` is a polished landing page and starter surface for the Flisk CLI: the create-t3-app idea, reimagined for local-first microservice systems.

It presents the generated stack story in one focused React/Vite experience: Bun, Node.js, TypeScript, Docker, Traefik, Tilt, Prisma, PostgreSQL, NATS JetStream, Infisical, Playwright, C4 diagrams, and `AGENTS.md`.

<p align="center">
  <img src="docs/readme-marquee.svg" alt="Bun, Node.js, TypeScript, Docker, Traefik, Tilt, Prisma, PostgreSQL, NATS JetStream, Infisical, Playwright, and AGENTS.md" width="100%">
</p>

> ⭐ **This page showcases [Flisk CLI](https://github.com/flisk-sh/flisk-cli).** If you like it, [star flisk on GitHub](https://github.com/flisk-sh/flisk-cli) so other developers can find it.

---

## Run It

### Prerequisites

- [Node.js 22+](https://nodejs.org/) for the local Vite app and GitHub Pages workflow parity.
- npm, included with Node.js.

```bash
git clone https://github.com/flisk-sh/create-flisk.git
cd create-flisk

npm install
npm run dev
```

The dev server binds to `127.0.0.1` from `package.json`.

```bash
# Build the static site
npm run build

# Preview the production build locally
npm run preview
```

---

## What This Is

Forge Flisk is not the generated microservice stack itself. It is the front door: a fast, visual explanation of creating a local-first microservice project with `npx create-microservices`.

The page frames the starter around three ideas:

| Promise | What the UI communicates |
| --- | --- |
| Describe the landscape | Pick service types, runtimes, databases, events, tests, secrets, and docs from one CLI flow. |
| Generate the topology | Produce manifests, Dockerfiles, routes, environment contracts, diagrams, and runnable service code. |
| Boot only what matters | Use Tilt and Traefik to start selected services with hot reload and healthy local URLs. |

<p align="center">
  <img src="docs/readme-bento.svg" alt="Flisk starter architecture cards" width="100%">
</p>

---

## Inside The Page

The app is intentionally small, but the interaction layer is rich enough to sell the product idea:

- Sticky glass navigation with direct jumps to stack, flow, and community sections.
- Cinematic hero with copyable `npx create-microservices` command.
- Animated terminal simulation showing the scaffold journey.
- Infinite technology marquee for the generated stack.
- Dense stack grid using Lucide icons for the core tools.
- Scroll-scrubbed manifesto text and pinned build-flow cards powered by GSAP ScrollTrigger.
- High-contrast call to action linking back to the Flisk ecosystem.

```text
create-flisk/
├── .github/workflows/pages.yml
├── docs/
│   ├── readme-bento.svg
│   ├── readme-flow.svg
│   ├── readme-hero.svg
│   └── readme-marquee.svg
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| App shell | React (`19.3.0`) + Vite (`8.3.0`) |
| Motion | GSAP (`3.15.0`) + ScrollTrigger |
| Icons | Lucide React (`1.45.0`) |
| Styling | Plain CSS with responsive layout and custom effects |
| Tooling | TypeScript (`7.0.2`), Playwright (`1.65.2`) |
| Build output | Static assets in `dist/` |
| Deployment | GitHub Pages |

The Vite config uses:

```js
base: '/create-flisk/'
```

That keeps asset paths correct when the site is published under the repository path on GitHub Pages.

---

## Ship It

GitHub Pages deployment is already wired in `.github/workflows/pages.yml`.

```bash
git push origin main
```

On every push to `main`, the workflow:

1. Installs dependencies with `npm ci`.
2. Builds the site with `npm run build`.
3. Uploads `dist/` as a Pages artifact.
4. Deploys the static site to GitHub Pages.

You can also trigger the workflow manually from GitHub Actions with `workflow_dispatch`.

---

## The Generated Stack Story

<p align="center">
  <img src="docs/readme-flow.svg" alt="Prompt to generated local stack flow" width="100%">
</p>

Forge Flisk positions the CLI around a simple path:

```text
answer prompts
  -> generate files
  -> boot locally
  -> inspect, test, and own the stack
```

The product promise is intentionally direct: start small, keep the whole landscape, and avoid mystery infrastructure.

---

<p align="center">
  <strong>Start the stack story. Generate the topology. Keep every file understandable.</strong>
</p>

<p align="center">
  <a href="https://github.com/flisk-sh">Flisk</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://github.com/flisk-sh/flisk-cli">Flisk CLI</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://github.com/flisk-sh/create-flisk">Repository</a>
  &nbsp;&nbsp;/&nbsp;&nbsp;
  MIT License
</p>

---

## Privacy

The site loads the Flisk Sans typeface from GitHub (raw.githubusercontent.com, with its stylesheet from flisk.si), so GitHub receives your IP address.

## Package Registries

The `create-flisk` package on npm and `@flisk-sh/create-flisk` on GitHub Packages contain a small executable that points users to `npx create-microservices`. The package does not generate projects itself or include the landing page. Clone this repository to build or reuse the website.

### Run from npm

```bash
npx create-flisk
```

### Install from GitHub Packages

GitHub Packages serves scoped npm packages only, so the GitHub Packages copy is published under the organization scope as `@flisk-sh/create-flisk`. Configure the `@flisk-sh` scope to use GitHub Packages and authenticate with a GitHub personal access token (classic) that has `read:packages` access:

```ini
# ~/.npmrc
@flisk-sh:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Then install the package:

```bash
npm install @flisk-sh/create-flisk
```

Keep the token private; do not commit it to a repository.

### Maintainer release

The registry release workflow runs only for a published GitHub Release. Before the first release, maintainers must claim the unscoped `create-flisk` name on npm and add a trusted publisher for it (repository `flisk-sh/create-flisk`, workflow `publish-package.yml`); trusted publishing replaces the previous `NPM_TOKEN` secret because an organization token cannot publish unscoped names. The workflow requires the release tag to match the package version (`v0.1.0` for version `0.1.0`), builds and validates one package archive, publishes that archive to npm, and publishes a scoped `@flisk-sh/create-flisk` archive to GitHub Packages.

Create a release from a matching version tag after updating `package.json` and `package-lock.json`. The Pages workflow remains separate and continues to deploy on pushes to `main`.

If one registry publish succeeds and the other fails, use the retained `create-flisk-package` workflow artifact to identify the exact package archive and version. Retry only the registry that failed if it accepts that version; otherwise increment the version and publish a new release to both registries.

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks, and pull requests.
