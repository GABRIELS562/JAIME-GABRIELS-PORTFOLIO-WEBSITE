# devops-profile-site

Profile site of Jaime Gabriels, DevOps engineer in Cape Town.

Static HTML, prerendered from React. No backend, no trackers, no external
requests. The hero is a simulated release that stops at an approval gate and
writes each step to a real SHA-256 hash chain.

## Run it

Needs Node 24 (`nvm use`).

```bash
npm ci
npm run dev        # missing content shows as a dashed marker
npm run build      # static site in dist/
npm run preview    # serve the build with the production headers
```

## Edit the text

All copy is in `src/content.ts`. A new number or fact also needs a line in
[`docs/claims.md`](docs/claims.md). After changing the name, title or story
line, run `npm run images` to redraw the share image.

## Check it

```bash
npm run lint && npm run typecheck && npm test
npx playwright install chromium
npm run build && npm run size && npm run test:e2e
npm run lighthouse
```

## Ship it

| Workflow | What it does |
|---|---|
| `pull-request.yml` | Runs every check and keeps the built site as an artifact |
| `deploy.yml` | On `main`: the same checks, a named approval, deploy, smoke test |
| `rollback.yml` | Returns to an earlier version, behind the same approval |

Setup, first deploy and rollback: [`docs/deployment.md`](docs/deployment.md).
Design choices: [`docs/decisions.md`](docs/decisions.md).

## Licence

The code is under the [MIT licence](LICENSE). The text, name and images are
© Jaime Gabriels, all rights reserved. Atkinson Hyperlegible Next and Mono are under the
SIL Open Font License ([`licences/`](licences)).
