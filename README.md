# devops-profile-site

Profile site of Jaime Gabriels, DevOps engineer in Cape Town.
Static HTML, prerendered from React, with no backend and no external requests.

## Run it

Needs Node 24 (`nvm use`).

```bash
npm ci
npm run dev        # missing content shows as dashed markers
npm run build      # static site in dist/
npm run preview    # serve the build on port 4173
```

## Edit the text

All copy is in `src/content.ts`. A new number or fact also needs a line in
[`docs/claims.md`](docs/claims.md).

## Check it

```bash
npm run lint
npm run typecheck
npm test
npm run build && npx playwright install chromium && npm run test:e2e
```

Design choices are in [`docs/decisions.md`](docs/decisions.md).
Fonts are Inter and JetBrains Mono, under the SIL Open Font License
([`licences/`](licences)).
