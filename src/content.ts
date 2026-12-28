/**
 * All copy on the site. This is the only file to edit for text.
 * Anything not supplied yet is a `todo(...)`: absent from a build, shown as a
 * dashed marker in `npm run dev`, and never filled with a guess.
 */
export type Supplied = { readonly status: 'ready'; readonly value: string }
export type Todo = { readonly status: 'todo'; readonly need: string }
export type MaybeSupplied = Supplied | Todo

const ready = (value: string): Supplied => ({ status: 'ready', value })
const todo = (need: string): Todo => ({ status: 'todo', need })

export const content = {
  site: {
    url: 'https://devops.lucidbuilds.co.za',
    source: 'https://github.com/GABRIELS562/JAIME-GABRIELS-PORTFOLIO-WEBSITE',
  },
  person: {
    name: 'Jaime Gabriels',
    title: 'DevOps Engineer',
    email: 'jgabriels26@gmail.com',
    github: ready('https://github.com/GABRIELS562'),
    linkedin: todo('LinkedIn URL, confirmed by Jaime'),
    cv: todo('CV PDF in public/cv/'),
  },
  nav: {
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Projects', href: '#projects' },
      { label: 'Background', href: '#background' },
      { label: 'Contact', href: '#contact' },
    ],
    cv: 'CV',
    email: 'Email',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
  },
  hero: {
    story:
      'I run CI/CD, releases and environments for 40 production microservices. My first 16 years were in an audited forensic laboratory.',
    facts: ['Cape Town, South Africa', 'One month’s notice', 'Open to relocation'],
  },
  actions: { email: 'Email me', cv: 'Download CV', linkedin: 'LinkedIn', github: 'GitHub' },
  chain: {
    heading: 'Nothing ships without approval. Try it.',
    note: 'Simulated release, real SHA-256 hashes',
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
    stopped: 'Release',
    statuses: {
      waiting: 'waiting',
      running: 'in progress',
      awaiting: 'awaiting you',
      done: 'done',
      rejected: 'rejected',
    },
    columns: { time: 'Time', stage: 'Stage', result: 'Result', prev: 'Prev', hash: 'Hash' },
    checks: { valid: 'valid', broken: 'broken' },
    messages: {
      idle: 'Ready',
      running: 'in progress',
      awaiting: 'Awaiting your approval.',
      released: 'Released. Your approval is recorded.',
      stopping: 'Rejected. Stopping the release.',
      stopped: 'Stopped. Production is unchanged.',
      inspectLater: 'After your decision you can verify this record, or tamper with it.',
      waitedLong: 'Still waiting. It never approves itself.',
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
      showRecord: 'See the record',
      hideRecord: 'Hide the record',
      verify: 'Verify chain',
      tamper: 'Tamper with a record',
    },
  },
  work: {
    heading: 'What I run now',
    context: 'IT consultancy, contracted to a leading telecommunications company',
    lead: 'I own CI/CD, releases and environments for a production Java platform.',
    numbers: [
      { value: 40, label: 'microservices in production' },
      { value: 4, label: 'OpenShift clusters' },
      { value: 2, label: 'data centres' },
    ],
    outcomes: [
      'Replaced manual deployments with gated GitLab pipelines: staged rollout, automated rollback.',
      'Moved all 40 services to a supported Java runtime.',
      'Rotate secrets with HashiCorp Vault, under change control.',
    ],
    soleTag: 'Sole DevOps engineer',
    projects: [
      {
        title: 'Virtual machines to OpenShift',
        text: 'Pipeline, container images and autoscaling Helm charts for a production Python automation platform.',
      },
      {
        title: 'New eight-service platform',
        text: 'From supplier handover to OpenShift staging, with air-gapped, checksum-verified image releases.',
      },
    ],
    keywordsLabel: 'Tools',
    keywords: [
      'Kubernetes',
      'OpenShift',
      'Helm',
      'Argo CD',
      'GitLab CI/CD',
      'GitHub Actions',
      'Terraform',
      'AWS',
      'Vault',
      'Prometheus',
      'Grafana',
      'ELK',
      'Python',
      'Bash',
    ],
  },
  projects: {
    heading: 'Built to be inspected',
    source: 'Read the source',
    decisionsLabel: 'Decisions',
    items: [
      {
        id: 'drift',
        title: 'Calibration drift detection',
        summary:
          'Sensors drift, and a model trained on old readings goes wrong quietly. A replacement is prepared automatically, but only a named person can promote it.',
        diagram: {
          summary:
            'A new batch is checked for drift. A rejected batch produces a candidate model, which waits at an approval gate. Only an approved model reaches production. The check, the candidate and the decision are each written to a hash-chained audit trail.',
          nodes: [
            { id: 'batch', label: 'New batch', note: 'sensor readings', at: [0, 0] },
            { id: 'check', label: 'Drift check', note: 'automatic', at: [1, 0] },
            { id: 'candidate', label: 'Candidate', note: 'automatic', at: [2, 0] },
            { id: 'gate', label: 'Approval', note: 'a named person', at: [3, 0], kind: 'gate' },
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
            node: 'production',
            choice: 'What went wrong: the cluster ran an old image',
            reason:
              'A moving tag hid it, while Git suggested otherwise. CI now commits the exact image digest, and Argo CD deploys that.',
          },
          {
            node: 'candidate',
            choice: 'Retraining makes a candidate, never a deployment',
            reason: 'A model that replaces itself cannot show who judged it fit for use.',
          },
          {
            node: 'audit',
            choice: 'The log is tamper-evident, not tamper-proof',
            reason: 'Every decision is chained with SHA-256 and checked daily. The docs say what that does not cover.',
          },
        ],
        repo: ready('https://github.com/GABRIELS562/calibration-drift-detection'),
      },
      {
        // Decisions appear once `repo` is ready: they need source to back them.
        id: 'gitops',
        title: 'GitOps on OpenShift',
        summary:
          'CI builds and scans, but holds no cluster credential. Argo CD pulls from Git, reverts manual changes in dev and test, and leaves production for a person to sync.',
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
            node: 'dev',
            choice: 'A database outage must not restart the app',
            reason:
              'The database check is in readiness, never liveness. Pods stop taking traffic but stay warm, with their logs.',
          },
          {
            node: 'ci',
            choice: 'CI holds no cluster credential',
            reason: 'A pipeline that logs in to every cluster ends up holding a production credential for each one.',
          },
          {
            node: 'prod',
            choice: 'Production has no automatic sync',
            reason: 'Dev and test follow Git on their own. A person decides when production moves.',
          },
        ],
        repo: todo('Public repo URL for the GitOps demo. Its decisions appear with it.'),
      },
    ],
  },
  background: {
    heading: 'Forensic scientist turned infrastructure engineer',
    barLabels: { start: 'Forensic laboratory', end: 'Software and infrastructure' },
    /** Months set the length of each part of the bar. `to: null` means today. */
    roles: [
      {
        dates: '2008 to 2024',
        from: '2008-06',
        to: '2024-03',
        role: 'Forensic Analyst',
        place: 'SAPS Forensic Science Laboratory',
        text: 'DNA casework, and expert testimony in court. Evidence only counts if every hand it passed through is on record.',
      },
      {
        dates: '2024 to 2025',
        from: '2024-04',
        to: '2025-12',
        role: 'Software Developer & DevOps Engineer',
        place: 'LabDNA Scientific',
        text: 'Designed and ran a production laboratory information system.',
      },
      {
        dates: '2025 to present',
        from: '2025-12',
        to: null,
        role: 'DevOps Engineer',
        place: 'IT consultancy',
        text: 'I hold a release to the same standard as evidence: what changed, who approved it, and when.',
      },
    ],
    certificationsLabel: 'Certified',
    topCertifications: [
      'Certified Kubernetes Administrator (CKA)',
      'AWS Solutions Architect Associate',
      'HashiCorp Terraform Associate',
    ],
    more: 'More certifications and education',
    otherCertifications: [
      'AWS AI Practitioner',
      'AWS AI Business Strategist',
      'Microsoft Azure Fundamentals',
      'AWS Cloud Practitioner',
      'PCAP Python Associate',
      'In progress: AWS Solutions Architect Professional, March 2027',
    ],
    education: [
      { award: ready('B.Sc. Biotechnology'), place: 'University of the Western Cape', year: '2007' },
      { award: todo('Exact name of the master’s degree'), place: 'UNISA School of Business Leadership', year: '2017' },
    ],
  },
  contact: {
    heading: 'Hiring for DevOps or platform engineering?',
  },
  footer: {
    lead: 'This site ships through a gate too:',
    /** Each id is a job in .github/workflows/deploy.yml, except the gate. */
    steps: [
      { id: 'checks', label: 'checks' },
      { id: 'approval', label: 'my approval' },
      { id: 'deploy', label: 'deploy' },
      { id: 'smoke', label: 'live test' },
    ],
    localBuild: 'local build',
    source: 'Source',
  },
  notFound: {
    title: 'Page not found',
    text: 'There is no record of this page.',
    home: 'Back to the home page',
  },
} as const
