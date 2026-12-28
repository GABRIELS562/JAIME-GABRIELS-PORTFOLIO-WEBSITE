# Claims

Every number and factual claim on the site, and where it comes from.
A claim with no source does not ship. "Stated by Jaime" means the wording came
from Jaime and cannot be checked from this repository.

## Page text

| Claim | Source |
|---|---|
| Runs CI/CD, releases and environments for 40 production microservices | Jaime's CV |
| 16 years as a forensic DNA analyst, with expert evidence in court | Jaime's CV. Jun 2008 to Mar 2024: 15 years 9 months, rounded up |
| Kubernetes certified (CKA), Cape Town, open to relocation, one month's notice | Jaime's CV |
| Roles and dates in the career line | Jaime's CV. The line is drawn from the months in `src/content.ts` |
| Built and ran a laboratory information system at LabDNA Scientific | Jaime's CV |
| "Why I care about approval" | Written for Jaime, in the first person, to be confirmed by Jaime |

The release is a simulation and says so. Its hashes are computed in the
visitor's browser with SHA-256 (`src/chain/hash.ts`), and each drawing is made
from the first eight digits of its hash (`src/chain/peaks.ts`).

## What went wrong

Source: the public `main` branch of `calibration-drift-detection`. Work that is
not published there is not claimed.

| Claim | Where |
|---|---|
| The textbook test flagged all nine batches; replaced by laboratory (Westgard) rules | `docs/adr/0003-drift-thresholds.md` |
| Batches 2 to 4 passed, 5 warned, 6 to 10 were rejected with sensors named | `docs/westgard-summary.md` |
| The reviewer rule was missing for three days after it was documented | `docs/adr/0004-gated-promotion.md` |
| The registry was killed at a 1 GiB limit; five faults found on real infrastructure | `docs/deployment.md` |
| The readings are a public gas sensor dataset, replayed (36 months) | `README.md` |
| The pipeline cannot promote a model; approval needs a name and a reason | `docs/adr/0004-gated-promotion.md` |
| Hash-chained audit trail | `docs/audit-trail-example.jsonl` |
| Argo CD on K3s | `docs/deployment.md` |

## Footer

| Claim | Source |
|---|---|
| The pipeline steps | `.github/workflows/`; `src/pipeline.test.ts` fails if they differ |
| Commit and build date | Set at build time by `vite.config.ts` |
| The sentence about this site's own gate is shown only on a build made by the pipeline | `build.isRelease` in `src/sections/Footer.tsx` |
| A merge to main waits for the owner's approval | `environment: production` in `deploy.yml`, plus the required reviewer set in GitHub |
