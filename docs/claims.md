# Claims

Every number and factual claim on the site, and where it comes from.
A claim with no source does not ship. "Stated by Jaime" means the wording came
from Jaime and cannot be checked from this repository.

## Page text

| Claim | Source |
|---|---|
| Builds and runs the pipelines that take code into production; replaced manual deployments with GitLab pipelines with approval and automated rollback, on OpenShift | Jaime's CV |
| Forensic DNA analyst until 2024, almost 16 years, with expert evidence in court | Jaime's CV. Jun 2008 to Mar 2024: 15 years 9 months |
| Every sample had a record of who had handled it, and Jaime had to be able to account for it in court | Follows from "chain-of-custody controls" and "expert court testimony" in the CV; confirmed by Jaime, 2026-12-28 |
| Laboratory information system at LabDNA Scientific that kept chain-of-custody records | Jaime's CV |
| DevOps engineer at an IT consultancy since December 2025 | Jaime's CV |
| Built on AWS for clients, using Terraform | Jaime's CV ("AWS client proofs of concept") |
| Runs releases for a live Java platform; GitLab pipelines with checks, approval, staged rollout and automatic rollback; incidents, security scanning and Java upgrades | Jaime's CV ("Microservices platform operations"). Names no client or product |
| Led the deployment of a second platform from supplier handover to staging | Jaime's CV ("New platform deployment"). Names no client or product |
| Certified in Kubernetes (CKA), AWS (Solutions Architect Associate) and Terraform (Associate); Cape Town; open to relocation | Jaime's CV |
| Tools listed under "What I work with" | Jaime's CV; Podman, Quay and F5 also stated by Jaime, 2026-12-28. Argo CD is used in the home project |
| All certifications and qualifications in that section, with their years | Jaime's CV, sidebar |
| LinkedIn address | Stated by Jaime, 2026-12-28. The address on the CV was wrong |

The release is a simulation and says so. Its hashes are computed in the
visitor's browser with SHA-256 (`src/chain/hash.ts`), and each drawing is made
from the first eight digits of its hash (`src/chain/peaks.ts`).

## What went wrong

Source: the public `main` branch of `calibration-drift-detection`. Work that is
not published there is not claimed.

| Claim | Where |
|---|---|
| The standard tests flagged all nine batches; replaced by laboratory (Westgard) rules | `docs/adr/0003-drift-thresholds.md` |
| Batches 2 to 4 passed, 5 warned, 6 to 10 were rejected with sensors named | `docs/westgard-summary.md` |
| The reviewer rule was missing for three days after it was documented | `docs/adr/0004-gated-promotion.md` |
| The registry was killed at a 1 GiB limit; five faults found on real infrastructure | `docs/deployment.md` |
| The readings are a public gas sensor dataset, replayed (36 months) | `README.md` |
| The pipeline cannot promote a model; approval needs a name and a reason | `docs/adr/0004-gated-promotion.md` |
| Hash-chained audit trail | `docs/audit-trail-example.jsonl` |
| Runs on a single-node home cluster | `docs/deployment.md` |

## Footer

| Claim | Source |
|---|---|
| The pipeline steps | `.github/workflows/`; `src/pipeline.test.ts` fails if they differ |
| Commit and build date | Set at build time by `vite.config.ts` |
| The line on how this version was published is shown only on a build made by the pipeline | `build.isRelease` in `src/sections/Footer.tsx` |
| A merge to main waits for the owner's approval | `environment: production` in `deploy.yml`, plus the required reviewer set in GitHub |
