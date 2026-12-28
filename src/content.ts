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

const DRIFT_REPO = 'https://github.com/GABRIELS562/calibration-drift-detection'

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
    linkedin: ready('https://www.linkedin.com/in/jaimegabriels'),
    cv: todo('CV PDF without a phone number, in public/cv/'),
    /** For search engines only. The page leaves the full list to the CV. */
    skills: [
      'DevOps',
      'Platform engineering',
      'Kubernetes',
      'OpenShift',
      'Helm',
      'Argo CD',
      'GitLab CI/CD',
      'GitHub Actions',
      'Terraform',
      'AWS',
      'HashiCorp Vault',
      'Prometheus',
      'Grafana',
      'Python',
    ],
  },
  nav: {
    links: [
      { label: 'Why approval', href: '#why' },
      { label: 'What went wrong', href: '#lessons' },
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
      'I run CI/CD, releases and environments for 40 production microservices. Before software, I spent 16 years as a forensic DNA analyst, giving expert evidence in court.',
    facts: ['Kubernetes certified (CKA)', 'Cape Town', 'Open to relocation'],
  },
  actions: { email: 'Email me', cv: 'Download CV', linkedin: 'LinkedIn', github: 'GitHub' },
  chain: {
    heading: 'This release goes nowhere until you approve it.',
    note: 'The release is simulated. The peaks are drawn from real SHA-256 hashes.',
    pipelineLabel: 'Release pipeline',
    ledgerLabel: 'Release record',
    noScript: 'This demonstration needs JavaScript. The rest of the page does not.',
    stages: {
      commit: 'Commit',
      build: 'Build',
      test: 'Test',
      scan: 'Scan',
      gate: 'Approval',
      deploy: 'Deploy',
      monitor: 'Monitor',
    },
    stopped: 'Release',
    statuses: {
      waiting: 'waiting',
      running: 'in progress',
      awaiting: 'waiting for you',
      notRun: 'not run',
    },
    columns: { time: 'Time', stage: 'Stage', result: 'Result', prev: 'Previous hash', hash: 'Hash' },
    checks: { match: 'match', noMatch: 'no match' },
    messages: {
      idle: 'Ready',
      running: 'in progress',
      awaiting: 'Waiting for your decision.',
      waitedLong: 'Still waiting. It never approves itself.',
      released: 'Released. Your approval is on record.',
      stopping: 'Rejected. Stopping the release.',
      stopped: 'Stopped. Production is unchanged.',
      tampered: 'The Scan record now says “skipped”. Verify it.',
      intact: 'Every record matches.',
      broken: { before: 'No match from record', after: 'onwards.' },
    },
    buttons: {
      approve: 'Approve release',
      reject: 'Reject',
      tamper: 'Tamper with it',
      verify: 'Verify it',
      again: 'Run again',
      showRecord: 'See the record',
      hideRecord: 'Hide the record',
    },
  },
  why: {
    heading: 'Why I care about approval',
    paragraphs: [
      'For 16 years I analysed DNA and gave expert evidence in court. A result only counted if I could show every hand the sample had passed through.',
      'Then I moved into software, and the questions stayed the same. What changed? Who approved it? When? If nobody can answer, the release should not have gone out.',
    ],
    /** Months set the length of each part of the line. `to: null` means today. */
    career: [
      { dates: '2008 to 2024', from: '2008-06', to: '2024-03', text: 'Forensic DNA analyst, SAPS Forensic Science Laboratory' },
      { dates: '2024 to 2025', from: '2024-04', to: '2025-12', text: 'Built and ran a laboratory information system, LabDNA Scientific' },
      { dates: '2025 to today', from: '2025-12', to: null, text: 'DevOps engineer, IT consultancy' },
    ],
  },
  lessons: {
    heading: 'What went wrong, and what I changed',
    intro:
      'I built a system that replays years of real gas sensor readings and watches for drift. When the sensors drift, it prepares a new model, but the pipeline cannot put that model into use. That takes a person, with their name and reason on record. These are the parts that did not go to plan.',
    evidence: 'Read the record',
    items: [
      {
        id: 'alarm',
        title: 'My alarm went off every single time',
        paragraphs: [
          'The textbook test for drift flagged every batch of readings, from the first one on. An alarm that never stops is an alarm nobody reads.',
          'So I went back to the rules laboratories use to judge their own instruments. Three batches passed, the fourth gave an early warning, and after that the alarm named the exact sensors to check.',
        ],
        source: `${DRIFT_REPO}/blob/main/docs/adr/0003-drift-thresholds.md`,
      },
      {
        id: 'control',
        title: 'I documented a control that did not exist',
        paragraphs: [
          'I wrote that no model could reach production without a named reviewer. The workflow was there. The GitHub setting that enforces it was not. For three days, my own document was wrong.',
          'I turned the setting on and left the mistake in the record. You cannot see that setting by reading the code, so the record now says how to check it.',
        ],
        source: `${DRIFT_REPO}/blob/main/docs/adr/0004-gated-promotion.md`,
      },
      {
        id: 'memory',
        title: 'Nothing said it was memory',
        paragraphs: [
          'On the real cluster, health checks timed out and the service kept dropping in and out. None of the symptoms pointed at the cause.',
          'The model registry was hitting its 1 GiB limit and being killed. The tests had passed. Real infrastructure found five faults that they did not, and I wrote down all five.',
        ],
        source: `${DRIFT_REPO}/blob/main/docs/deployment.md`,
      },
    ],
    /** Batches 2 to 10, from docs/drift-summary.md and docs/westgard-summary.md in the project. */
    alarms: {
      summary:
        'Nine batches of readings, judged two ways. The textbook rule raised the alarm on all nine. The laboratory rule passed three, warned on one, and raised the alarm on five.',
      rules: [
        { label: 'Textbook rule', verdicts: ['alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm'] },
        { label: 'Laboratory rule', verdicts: ['pass', 'pass', 'pass', 'warning', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm'] },
      ],
      key: { pass: 'pass', warning: 'warning', alarm: 'alarm' },
    },
    diagramHeading: 'How it works',
    source: 'Read the source',
    repo: ready(DRIFT_REPO),
    diagram: {
      summary:
        'A new batch is checked for drift. A rejected batch produces a candidate model, which waits at an approval gate. Only an approved model reaches production. The check, the candidate and the decision are each written to a hash-chained audit trail.',
      nodes: [
        { id: 'batch', label: 'New batch', note: 'sensor readings', at: [0, 0] },
        { id: 'check', label: 'Drift check', note: 'automatic', at: [1, 0] },
        { id: 'candidate', label: 'New model', note: 'automatic', at: [2, 0] },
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
  },
  contact: {
    heading: 'Hiring for DevOps or platform engineering?',
    text: 'I am in Cape Town, open to relocating, and on one month’s notice.',
  },
  footer: {
    /** Shown only on a build that went through the pipeline. */
    lead: 'This site ships through a gate too:',
    /** Each id is a job in .github/workflows/deploy.yml, except the gate. */
    steps: [
      { id: 'checks', label: 'checks' },
      { id: 'approval', label: 'my approval' },
      { id: 'deploy', label: 'deploy' },
      { id: 'smoke', label: 'live test' },
    ],
    localBuild: 'local build',
    source: 'Source of this site',
  },
  notFound: {
    title: 'Page not found',
    text: 'There is no record of this page.',
    home: 'Back to the home page',
  },
} as const
