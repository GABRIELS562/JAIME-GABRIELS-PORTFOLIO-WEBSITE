/**
 * All copy on the site. This is the only file to edit for text.
 * Anything not supplied yet is a `todo(...)`: it is hidden in production,
 * shown as a dashed marker in `npm run dev`, and never filled with a guess.
 */
export type Supplied = { readonly status: 'ready'; readonly value: string }
export type Todo = { readonly status: 'todo'; readonly need: string }
export type MaybeSupplied = Supplied | Todo
/** Written for Jaime to approve. Treated like a todo until it becomes `ready(...)`. */
export type Draft = { readonly status: 'draft'; readonly value: string }

const ready = (value: string): Supplied => ({ status: 'ready', value })
const todo = (need: string): Todo => ({ status: 'todo', need })
const draft = (value: string): Draft => ({ status: 'draft', value })

const certifications = {
  held: [
    'Certified Kubernetes Administrator (CKA)',
    'AWS Solutions Architect Associate',
    'HashiCorp Terraform Associate',
    'AWS AI Practitioner',
    'AWS AI Business Strategist',
    'Microsoft Azure Fundamentals',
    'AWS Cloud Practitioner',
    'PCAP Python Associate',
  ],
  inProgress: { name: 'AWS Solutions Architect Professional', due: 'March 2027' },
} as const

export const content = {
  site: {
    url: 'https://devops.lucidbuilds.co.za',
    source: 'https://github.com/GABRIELS562/JAIME-GABRIELS-PORTFOLIO-WEBSITE',
  },
  person: {
    name: 'Jaime Gabriels',
    title: 'DevOps Engineer',
    location: 'Cape Town, South Africa',
    email: 'jgabriels26@gmail.com',
    github: ready('https://github.com/GABRIELS562'),
    linkedin: todo('LinkedIn URL, confirmed by Jaime'),
    cv: todo('CV PDF in public/cv/'),
    notice: 'One month’s notice',
    relocation: 'Open',
  },
  nav: {
    links: [
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Certifications', href: '#certifications' },
      { label: 'Contact', href: '#contact' },
    ],
    cv: 'CV',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
  },
  hero: {
    story:
      '16 years in an audited forensic laboratory, now building delivery pipelines where nothing reaches production without a gate and a record.',
    cvButton: 'Download CV',
    githubButton: 'GitHub',
    facts: { location: 'Location', notice: 'Availability', relocation: 'Relocation' },
  },
  chain: {
    heading: 'Chain of custody',
    note: 'A simulated release. The SHA-256 hashes are real.',
    pipelineLabel: 'Release pipeline',
    ledgerLabel: 'Release ledger',
    noScript: 'This demonstration needs JavaScript. The rest of the page does not.',
    stages: {
      commit: 'Commit',
      build: 'Build',
      test: 'Test',
      scan: 'Scan',
      gate: 'Approval gate',
      deploy: 'Deploy',
      monitor: 'Monitor',
    },
    rollback: 'Rollback',
    statuses: { waiting: 'waiting', running: 'in progress', awaiting: 'awaiting you', done: 'done', rejected: 'rejected' },
    columns: { time: 'Time', stage: 'Stage', result: 'Result', prev: 'Prev', hash: 'Hash' },
    checks: { valid: 'valid', broken: 'broken' },
    messages: {
      idle: 'Ready',
      running: 'in progress',
      awaiting: 'Awaiting approval. Your decision.',
      released: 'Released, with your approval on record.',
      rollingBack: 'Rejected. Rolling back.',
      rolledBack: 'Rolled back to the last good release, and recorded.',
      waitedLong: 'Nothing ships without a named approval.',
      tampered: 'The Scan record was changed after the fact. Verify the chain to see what breaks.',
    },
    verified: {
      intact: 'Every hash recomputed. The chain is intact.',
      broken: 'The chain is broken from record',
    },
    buttons: {
      approve: 'Approve release',
      reject: 'Reject',
      again: 'Run again',
      verify: 'Verify chain',
      tamper: 'Tamper with a record',
    },
  },
  summary:
    'DevOps engineer running CI/CD, releases and reliability for a 40-microservice production platform across four OpenShift clusters at a leading telecommunications company, and sole DevOps engineer on two further OpenShift platform projects. Certified in Kubernetes (CKA), AWS and Terraform. Previously 16 years in an ISO 17025 forensic laboratory.',
  proof: {
    heading: 'At a glance',
    facts: [
      { value: 40, label: 'microservices in production' },
      { value: 4, label: 'OpenShift clusters across 2 data centres' },
      { value: 16, label: 'years in an ISO 17025 laboratory' },
      { value: certifications.held.length, label: 'certifications' },
      { value: 2, label: 'platform projects as sole DevOps engineer' },
    ],
  },
  story: {
    label: 'Story',
    heading: 'Forensic scientist turned infrastructure engineer.',
    lead: 'Same analytical rigor, different systems. From tracing evidence to tracing pipelines.',
    carriedOver: 'What carried over',
    stops: [
      {
        role: 'Forensic Analyst',
        place: 'SAPS Forensic Science Laboratory',
        dates: 'Jun 2008 to Mar 2024',
        what: 'DNA casework and expert court testimony under ISO 17025 and chain-of-custody controls.',
        carried: draft(
          'Evidence only counts if every hand it passed through is on record. I hold a release to the same standard: what changed, who approved it, and when.',
        ),
      },
      {
        role: 'Software Developer & DevOps Engineer',
        place: 'LabDNA Scientific',
        dates: 'Apr 2024 to Dec 2025',
        what: 'Designed and ran a production laboratory information system (React, Node.js, PostgreSQL, Docker, GitHub Actions).',
        carried: draft(
          'I knew from the bench what a laboratory has to be able to show afterwards. This time I was building and running the system that had to show it.',
        ),
      },
      {
        role: 'DevOps Engineer',
        place: 'IT consultancy, contracted to a leading telecommunications company',
        dates: 'Dec 2025 to present',
        what: 'CI/CD, releases and reliability for a 40-microservice production platform, and sole DevOps engineer on two further platform projects.',
        carried: draft(
          'Approvals, records and a tested way back were normal in the laboratory. Here I build them into the pipeline, so following the process is the easy path.',
        ),
      },
    ],
  },
  experience: {
    label: 'Experience',
    heading: 'DevOps Engineer, current role',
    context: 'IT consultancy, contracted to a leading telecommunications company. Dec 2025 to present.',
    more: 'What I built',
    soleTag: 'Sole DevOps engineer',
    cards: [
      {
        title: 'Microservices platform operations',
        situation: 'A 40-service Java platform in production. I own its CI/CD, releases and environments.',
        isSole: false,
        outcomes: [
          'Replaced manual deployments with gated GitLab pipelines',
          'Moved all 40 services to a supported Java runtime',
          'Run SAST, dependency, container and secrets scanning',
        ],
        built: [
          'Pipelines with preflight checks, approvals, staged rollout and automated rollback',
          'Incident response and monitoring with Prometheus, Grafana and ELK',
          'Secrets rotation with HashiCorp Vault under change control',
        ],
      },
      {
        title: 'Automation platform migration to OpenShift',
        situation: 'A production Python browser-automation platform, moving from virtual machines to OpenShift.',
        isSole: true,
        outcomes: [
          'Built the GitLab pipeline for the move',
          'Wrote Helm charts for an orchestrator and two worker types, with autoscaling',
          'Security scanning on every run',
        ],
        built: [
          'Three multi-stage, non-root images',
          'Branch rules and manual approvals',
          'Readiness checks and alert rules',
        ],
      },
      {
        title: 'New platform deployment',
        situation: 'A new eight-service Java platform, taken from supplier handover to a running environment.',
        isSole: true,
        outcomes: [
          'Led the OpenShift staging deployment',
          'Packaged all eight services in a single Helm chart',
          'Tested resilience under load',
        ],
        built: [
          'Air-gapped, checksum-verified image releases',
          'Ingress for HTTP and non-HTTP traffic',
          'A fixed egress address',
        ],
      },
      {
        title: 'AWS client proofs of concept',
        situation: 'Four AWS builds for clients, from lift-and-shift to containers.',
        isSole: false,
        outcomes: [
          'WordPress lift-and-shift to Lightsail',
          'WordPress workload on ECS Fargate with S3 optimisation',
          'Automated backup and restore for a small business',
        ],
        built: ['A company website on ECS Fargate', 'All of it in Terraform and Terragrunt, with CI/CD pipelines'],
      },
    ],
  },
  projects: {
    label: 'Projects',
    heading: 'Two systems built around a gate',
    labels: { problem: 'Problem', decisions: 'Decisions', stack: 'Stack', source: 'Read the source', evidence: 'Screenshots' },
    items: [
      {
        id: 'drift',
        title: 'Governed calibration drift detection',
        problem:
          'Instruments drift, so a model trained on last year’s readings goes wrong without tripping a fault. Retraining it automatically would put a model nobody has reviewed in charge of results.',
        diagram: {
          summary:
            'A new batch is checked for drift. A rejected batch produces a candidate model, which waits at an approval gate. Only an approved model reaches production. The check, the candidate and the decision are each written to a hash-chained audit trail.',
          nodes: [
            { id: 'batch', label: 'New batch', note: 'sensor readings', at: [0, 0] },
            { id: 'check', label: 'Drift check', note: 'automatic', at: [1, 0] },
            { id: 'candidate', label: 'Candidate', note: 'automatic', at: [2, 0] },
            { id: 'gate', label: 'Approval gate', note: 'a named person', at: [3, 0], kind: 'gate' },
            { id: 'production', label: 'Production', note: 'Argo CD, K3s', at: [4, 0] },
            { id: 'audit', label: 'Audit trail', note: 'hash-chained', at: [1, 1], span: 3 },
          ],
          edges: [
            ['batch', 'check'],
            ['check', 'candidate'],
            ['candidate', 'gate'],
            ['gate', 'production'],
            ['check', 'audit'],
            ['candidate', 'audit'],
            ['gate', 'audit'],
          ],
        },
        decisions: [
          {
            choice: 'Retraining makes a candidate, never a deployment',
            reason:
              'A model that replaces itself cannot show who judged it fit for use. Promotion needs a named person and a reason, inside a protected GitHub environment.',
          },
          {
            choice: 'Every step goes into a hash-chained log',
            reason:
              'Evaluations, approvals, rejections and rollbacks are chained with SHA-256 and verified daily. That makes the log tamper-evident, not tamper-proof.',
          },
          {
            choice: 'Deploy by digest, not by tag',
            reason:
              'With a moving tag, the cluster kept running an old image while Git suggested otherwise. CI now commits the exact digest and Argo CD rolls it out.',
          },
        ],
        stack: ['GitHub Actions', 'Helm', 'Argo CD', 'K3s', 'Prometheus alerts', 'Python'],
        evidence: todo('Screenshots of the drift project'),
        repo: ready('https://github.com/GABRIELS562/calibration-drift-detection'),
        repoPending: '',
      },
      {
        id: 'gitops',
        title: 'GitOps platform demo on OpenShift',
        problem:
          'A pipeline that logs in to every cluster ends up holding a production credential for each one. And when somebody changes a cluster by hand, nothing notices.',
        diagram: {
          summary:
            'A merged pull request triggers a build and scan. The build commits an image digest to Git. Argo CD reads Git and syncs dev and test automatically. Production waits for a person to press sync.',
          nodes: [
            { id: 'pr', label: 'Pull request', note: 'validated', at: [0, 0] },
            { id: 'ci', label: 'Build and scan', note: 'no cluster access', at: [1, 0] },
            { id: 'git', label: 'Git', note: 'image digest', at: [2, 0] },
            { id: 'argo', label: 'Argo CD', note: 'pulls from Git', at: [3, 0] },
            { id: 'dev', label: 'Dev and test', note: 'automatic sync', at: [4, 0] },
            { id: 'prod', label: 'Production', note: 'manual sync', at: [4, 1], kind: 'gate' },
          ],
          edges: [
            ['pr', 'ci'],
            ['ci', 'git'],
            ['git', 'argo'],
            ['argo', 'dev'],
            ['argo', 'prod'],
          ],
        },
        decisions: [
          {
            choice: 'The cluster pulls, CI never pushes',
            reason:
              'CI holds no cluster credential. The only way to change a cluster is a commit that Argo CD reads, so Git is also the deployment record.',
          },
          {
            choice: 'Self-heal and prune everywhere except production',
            reason:
              'Manual changes in dev and test are reverted from Git. Production has no automatic sync: a person decides when it moves.',
          },
          {
            choice: 'The database check is in readiness, never liveness',
            reason:
              'If the database goes down, pods stop taking traffic but are not restarted. They are still warm, with their logs, when it comes back.',
          },
        ],
        stack: ['OpenShift', 'Argo CD', 'App-of-apps', 'ApplicationSet (placeholder fleet)', 'Helm', 'GitHub Actions'],
        evidence: todo('Screenshots of the GitOps demo'),
        repo: todo('Public repo URL for the GitOps demo'),
        repoPending: 'Repo coming',
      },
    ],
  },
  credentials: {
    label: 'Certifications',
    heading: 'Certifications and education',
    inProgress: 'In progress',
    educationLabel: 'Education',
    education: [
      // TODO: the exact name of the master's degree, from Jaime.
      { award: 'Master’s degree', place: 'UNISA School of Business Leadership', year: '2017' },
      { award: 'B.Sc. Biotechnology', place: 'University of the Western Cape', year: '2007' },
      { award: 'Software Development Bootcamp', place: 'Codespace Academy', year: '2024' },
    ],
  },
  skills: {
    label: 'Skills',
    heading: 'What I work with',
    groups: [
      { name: 'Containers', items: 'Kubernetes, OpenShift, Docker, Podman, Helm' },
      { name: 'CI/CD and GitOps', items: 'GitLab CI/CD, GitHub Actions, Argo CD' },
      { name: 'Infrastructure as Code', items: 'Terraform, Terragrunt, Helm' },
      { name: 'Cloud', items: 'AWS: EC2, S3, IAM, VPC, ECS Fargate, Lightsail' },
      { name: 'DevSecOps', items: 'SAST, SCA, container and secrets scanning, Vault' },
      { name: 'Observability', items: 'Prometheus, Alertmanager, Grafana, ELK' },
      { name: 'Scripting', items: 'Bash, Python, SQL' },
    ],
  },
  contact: {
    label: 'Contact',
    heading: 'Hiring for DevOps or platform engineering?',
    links: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'Download CV' },
  },
  footer: {
    label: 'How this site ships',
    lead: 'The same rule applies here. A merge to main waits for the owner’s approval before it goes live.',
    diagram: {
      summary:
        'Checks run on every change. A merge to main then waits at an approval gate, is deployed, and is tested on the live address.',
      nodes: [
        { id: 'checks', label: 'Checks', note: 'tests and budgets', at: [0, 0] },
        { id: 'approval', label: 'Approval gate', note: 'site owner', at: [1, 0], kind: 'gate' },
        { id: 'deploy', label: 'Deploy', note: 'main only', at: [2, 0] },
        { id: 'smoke', label: 'Smoke test', note: 'live address', at: [3, 0] },
      ],
      edges: [
        ['checks', 'approval'],
        ['approval', 'deploy'],
        ['deploy', 'smoke'],
      ],
    },
    commit: 'Commit',
    built: 'Built',
    localBuild: 'local build',
    source: 'Source',
  },
  notFound: {
    title: 'Page not found',
    text: 'There is no record of this page.',
    home: 'Back to the home page',
  },
  certifications,
} as const
