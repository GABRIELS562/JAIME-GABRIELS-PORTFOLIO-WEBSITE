# Deployment

The site is a Cloudflare Worker that serves static files and runs no code.

## First time

1. Sign in: `npx wrangler login`.
2. `npm run build && npx wrangler deploy`. Wrangler prints a `workers.dev`
   address. Check the site there.
3. In Cloudflare: Workers & Pages → `devops-profile-site` → Settings →
   Domains & Routes → Add → Custom domain. Cloudflare creates the DNS record
   and certificate for that hostname only.
4. `npm run test:smoke` tests the public address.

## Turn on the pipeline

Do these in order. The deploy job stays off until the last step.

1. GitHub → Settings → General: make `main` the default branch. The rollback
   button and Dependabot only work from the default branch.
2. GitHub → Settings → Environments → New environment → `production`:
   - Add yourself as a required reviewer.
   - Leave "Prevent self-review" off, or you cannot approve your own release.
   - Untick "Allow administrators to bypass".
   - Limit deployment branches to `main`.
3. Cloudflare → My Profile → API Tokens → Create custom token. Permission:
   Account → Workers Scripts → Edit. Account resources: this account only. No
   zone permission is needed, because the domain was added by hand. Cloudflare
   cannot limit this permission to one Worker.
4. Inside the `production` environment (not under repository secrets, where
   any branch could read them), add the secrets `CLOUDFLARE_API_TOKEN` and
   `CLOUDFLARE_ACCOUNT_ID`.
5. Settings → Secrets and variables → Actions → Variables: add
   `DEPLOY_ENABLED` with the value `true`.

## Roll back

1. Reject or cancel any deploy that is waiting for approval. It would hold the
   queue. Do not merge until the rollback is done.
2. `npx wrangler deployments list` shows the version IDs that were live.
3. GitHub → Actions → rollback → Run workflow, with the version ID and a
   reason. It waits for the same approval as a deploy.

The smoke test afterwards compares the site with the current title and
headers, so it can fail after a good rollback if either has changed since.

By hand, if GitHub is down: `npx wrangler rollback <version-id>`.
