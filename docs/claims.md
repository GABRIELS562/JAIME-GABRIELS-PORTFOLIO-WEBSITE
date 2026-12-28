# Claims

Every number and factual claim on the site, and where it comes from.
A claim with no source does not ship. "Stated by Jaime" means the wording came
from Jaime and cannot be checked from this repository.

## Hero and current work

| Claim | Source |
|---|---|
| First 16 years in an audited forensic laboratory | Stated by Jaime. Jun 2008 to Mar 2024: 15 years 9 months, rounded up |
| Cape Town, one month's notice, open to relocation | Stated by Jaime |
| 40 microservices in production | Stated by Jaime (current role) |
| 4 OpenShift clusters | Stated by Jaime (current role) |
| 2 data centres | Stated by Jaime (current role) |
| Owns CI/CD, releases and environments; the three outcomes listed | Stated by Jaime (current role) |
| Sole DevOps engineer on two projects, and what each covered | Stated by Jaime (current role) |
| IT consultancy, contracted to a leading telecommunications company | Wording given by Jaime |
| Tools | Stated by Jaime |

The hero animation is a simulation and says so. Its hashes are computed in the
visitor's browser with SHA-256 (`src/chain/hash.ts`).

## Background

| Claim | Source |
|---|---|
| Roles, employers and dates | Stated by Jaime. The bar is drawn from the months in `src/content.ts` |
| DNA casework and expert court testimony | Stated by Jaime |
| Designed and ran a production laboratory information system | Stated by Jaime |
| Certifications, and the March 2027 date for the one in progress | Stated by Jaime |
| Degree and year | Stated by Jaime |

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

## Footer

| Claim | Source |
|---|---|
| The pipeline steps | `.github/workflows/`; `src/pipeline.test.ts` fails if they differ |
| Commit and build date | Set at build time by `vite.config.ts` |
| A merge to main waits for the owner's approval | `environment: production` in `deploy.yml`, plus the required reviewer set in GitHub |
