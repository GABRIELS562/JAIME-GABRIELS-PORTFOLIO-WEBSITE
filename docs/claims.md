# Claims

Every number and factual claim on the site, and where it comes from.
A claim with no source does not ship. "Stated by Jaime" means the wording came
from Jaime and cannot be checked from this repository.

## Hero and proof strip

| Claim | Source |
|---|---|
| 16 years in an audited forensic laboratory | Same source as "years in an ISO 17025 laboratory" |
| Building pipelines where nothing reaches production without a gate and a record | Stated by Jaime; describes the gated pipelines in the current role |
| One month's notice, open to relocation | Stated by Jaime |
| 40 microservices in production | Stated by Jaime (current role) |
| 4 OpenShift clusters across 2 data centres | Stated by Jaime (current role) |
| 16 years in an ISO 17025 laboratory | Stated by Jaime. Jun 2008 to Mar 2024: 15 years 9 months, rounded up |
| 8 certifications | Counted from the list in `src/content.ts` |
| 2 platform projects as sole DevOps engineer | Stated by Jaime (current role) |

The hero animation is a simulation and says so. Its hashes are computed in the
visitor's browser with SHA-256 (`src/chain/hash.ts`).

## Story, experience, certifications, education, skills

| Claim | Source |
|---|---|
| Roles, employers and dates | Stated by Jaime |
| DNA casework and expert court testimony under ISO 17025 and chain-of-custody controls | Stated by Jaime |
| Designed and ran a production laboratory information system, and its stack | Stated by Jaime |
| Every item on the four experience cards, including 40 services, eight services, two worker types and three images | Stated by Jaime |
| Certifications, and the March 2027 date for the one in progress | Stated by Jaime |
| Degrees, bootcamp and years | Stated by Jaime |
| Skills | Stated by Jaime |

## Governed calibration drift detection

Source: the project's own repository, `calibration-drift-detection`.

| Claim | Where |
|---|---|
| Drift is detected and a candidate prepared automatically; only a named person can promote it | `README.md`, `docs/adr/0004-gated-promotion.md` |
| Approval runs in a protected GitHub environment and needs a person and a reason | `README.md`, "What happens" |
| Audit trail is a SHA-256 hash chain, verified daily, tamper-evident and not tamper-proof | `README.md`, "What happens" and "Limits" |
| A moving tag left the cluster on an old image; deploys are now by digest | `docs/adr/0008-deploy-by-digest.md` |
| Argo CD on K3s, Helm, Prometheus alerts | `README.md`, "How it is delivered" |

## GitOps platform demo on OpenShift

Source: the project's own repository, `argocd-gitops-demo` (not yet public).

| Claim | Where |
|---|---|
| CI holds no cluster credential; Argo CD pulls from Git | `README.md`, "How it fits together" |
| Dev and test sync automatically with self-heal and prune; production is synced by hand | `argocd/apps/` |
| The database check is in readiness, never liveness | `charts/petclinic/templates/deployment.yaml` |
| OpenShift, app-of-apps, Helm, GitHub Actions | `README.md`, "What it demonstrates" |
| The ApplicationSet generates placeholder workloads | `argocd/apps/platform-estate.yaml` |

## Footer

| Claim | Source |
|---|---|
| The pipeline drawing | `.github/workflows/`; `src/pipeline.test.ts` fails if they differ |
| Commit and build date | Set at build time by `vite.config.ts` |
| A merge to main waits for the owner's approval | `environment: production` in `deploy.yml`, plus the required reviewer set in GitHub |
