/** All copy on the site. This is the only file to edit for text. */
const EMAIL = 'jgabriels26@gmail.com'
const DRIFT_REPO = 'https://github.com/GABRIELS562/calibration-drift-detection'

export const content = {
  site: {
    url: 'https://devops.lucidbuilds.co.za',
    source: 'https://github.com/GABRIELS562/JAIME-GABRIELS-PORTFOLIO-WEBSITE',
  },
  person: {
    name: 'Jaime Gabriels',
    title: 'DevOps Engineer',
    email: EMAIL,
    /** The CV has a phone number on it, so it is sent on request and never published. */
    cvRequest: `mailto:${EMAIL}?subject=CV%20request%3A%20Jaime%20Gabriels`,
    github: 'https://github.com/GABRIELS562',
    linkedin: 'https://www.linkedin.com/in/jaime-gabriels-643132386/',
    /** For search engines only. */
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
      { label: 'How I got here', href: '#story' },
      { label: 'What went wrong', href: '#lessons' },
      { label: 'Qualifications', href: '#qualifications' },
      { label: 'Contact', href: '#contact' },
    ],
    email: 'Email',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    newTab: '(opens in a new tab)',
  },
  hero: {
    story:
      'I build and run the pipelines that take code into production. Until 2024 I was a forensic DNA analyst and gave expert evidence in court.',
    facts: ['Certified in Kubernetes (CKA), AWS and Terraform', 'Cape Town, open to relocation'],
  },
  actions: { email: 'Email me', cv: 'Request CV', linkedin: 'LinkedIn', github: 'GitHub' },
  chain: {
    heading: 'This release goes nowhere until you approve it.',
    note: 'The release is simulated. The peaks are drawn from each record’s digital fingerprint, a real SHA-256 hash that also depends on the record before it.',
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
      released: 'Released, and on record. Now try to falsify it.',
      stopping: 'Rejected. Stopping the release.',
      stopped: 'Stopped. Production is unchanged.',
      falsified: 'The Scan record now says “skipped”. Will anyone notice?',
      checking: 'Checking each record.',
      caught: { before: 'Caught. Nothing matches from', after: 'onwards.' },
    },
    buttons: {
      approve: 'Approve release',
      reject: 'Reject',
      falsify: 'Change a record',
      check: 'Check records',
      again: 'Run again',
      showRecord: 'See the record',
      hideRecord: 'Hide the record',
    },
  },
  story: {
    heading: 'How I got here',
    paragraphs: [
      'I was a DNA analyst at the South African Police Service (SAPS) Forensic Science Laboratory for almost 16 years. Every sample had a record of who had handled it, and I had to be able to account for that record in court.',
      'In 2024 I moved into software and built a laboratory information system at LabDNA Scientific. It had to keep the same kind of record.',
      'I have been a DevOps engineer at an IT consultancy since December 2025. Most of my work is on OpenShift, and I have also built on AWS for clients, using Terraform.',
    ],
    work: {
      title: 'What I do now',
      paragraphs: [
        'I run releases for a live Java platform. I replaced manual deployments with GitLab pipelines that check each release, wait for approval, roll out in stages and can roll back automatically.',
        'I also handle incidents, security scanning and Java upgrades, and I led the deployment of a second platform from supplier handover to staging.',
      ],
    },
  },
  tools: {
    heading: 'What I work with',
    groups: [
      { name: 'Platforms', items: 'Kubernetes, OpenShift, Helm, Podman, Quay' },
      { name: 'Pipelines', items: 'GitLab CI/CD, GitHub Actions, Argo CD' },
      { name: 'Cloud', items: 'AWS, Terraform, Terragrunt' },
      { name: 'Security', items: 'HashiCorp Vault; scanning of code, containers and secrets' },
      { name: 'Monitoring', items: 'Prometheus, Grafana, ELK' },
      { name: 'Systems and code', items: 'Linux, F5, Python, Bash, SQL' },
    ],
  },
  lessons: {
    heading: 'What went wrong, and what I changed',
    intro:
      'I built a system that checks gas sensors for drift, which is when readings shift as a sensor ages. It replays 36 months of public sensor data. When it finds drift it trains a new model, but the training job cannot put that model into use. Someone has to approve it and give a reason. In this project, that is me.',
    evidence: 'See it on GitHub',
    items: [
      {
        id: 'alarm',
        title: 'The drift alarm went off on every batch',
        paragraphs: [
          'My first check used the standard statistical tests. They raised the alarm on all nine batches, so they could not tell me which ones needed attention.',
          'I replaced them with the Westgard rules, which laboratories use to check their own instruments. The first three batches passed and the fourth gave a warning. The other five raised the alarm and named the sensors to check.',
        ],
        source: `${DRIFT_REPO}/blob/main/docs/adr/0003-drift-thresholds.md`,
      },
      {
        id: 'approval',
        title: 'I documented an approval step that was not switched on',
        paragraphs: [
          'I wrote that no model could reach production until a named reviewer approved it. The workflow existed, but I had not switched on the GitHub setting that makes it wait. The document was wrong for three days.',
          'I switched it on and noted the mistake in the same document. The setting is not visible in the code, so I added the command that checks it.',
        ],
        source: `${DRIFT_REPO}/blob/main/docs/adr/0004-gated-promotion.md`,
      },
      {
        id: 'memory',
        title: 'The health checks failed, but the cause was memory',
        paragraphs: [
          'On my home Kubernetes cluster, health checks timed out and the service kept dropping out. The cause was the model registry, which stores each version of the model. It was going over its 1 GiB memory limit and being shut down.',
          'It was one of five faults that only appeared on the cluster. All five are fixed and written up.',
        ],
        source: `${DRIFT_REPO}/blob/main/docs/deployment.md`,
      },
    ],
    /** Batches 2 to 10, from docs/drift-summary.md and docs/westgard-summary.md in the project. */
    alarms: {
      summary:
        'Nine batches of readings, judged two ways. The standard tests raised the alarm on all nine. The Westgard rules passed three, warned on one, and raised the alarm on five.',
      rules: [
        { label: 'Standard tests', verdicts: ['alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm'] },
        { label: 'Westgard rules', verdicts: ['pass', 'pass', 'pass', 'warning', 'alarm', 'alarm', 'alarm', 'alarm', 'alarm'] },
      ],
      key: { pass: 'pass', warning: 'warning', alarm: 'alarm' },
    },
    diagramHeading: 'How it works',
    source: 'Code on GitHub',
    repo: DRIFT_REPO,
    diagram: {
      summary:
        'A new batch is checked for drift. A rejected batch produces a candidate model, which waits at an approval gate. Only an approved model reaches production. The check, the candidate and the decision are each written to a hash-chained audit trail.',
      nodes: [
        { id: 'batch', label: 'New batch', note: 'sensor readings', at: [0, 0] },
        { id: 'check', label: 'Drift check', note: 'automatic', at: [1, 0] },
        { id: 'candidate', label: 'New model', note: 'only after drift', at: [2, 0] },
        { id: 'gate', label: 'Approval', note: 'a named person', at: [3, 0], kind: 'gate' },
        { id: 'production', label: 'Production', note: 'home cluster', at: [4, 0] },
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
  qualifications: {
    heading: 'Qualifications',
    certifications: {
      heading: 'Certifications',
      items: [
        { logo: 'kubernetes', name: 'Certified Kubernetes Administrator (CKA)' },
        { logo: 'aws', name: 'AWS Solutions Architect Associate' },
        { logo: 'terraform', name: 'HashiCorp Terraform Associate' },
        { logo: 'aws', name: 'AWS AI Practitioner' },
        { logo: 'aws', name: 'AWS AI Business Strategist' },
        { logo: 'aws', name: 'AWS Cloud Practitioner' },
        { logo: 'azure', name: 'Microsoft Azure Fundamentals' },
        { logo: 'python', name: 'PCAP Python Associate' },
        { logo: 'aws', name: 'AWS Solutions Architect Professional', detail: 'In progress, expected March 2027' },
      ],
    },
    education: {
      heading: 'Education',
      items: [
        { name: 'Master of Business Leadership', detail: 'UNISA School of Business Leadership, 2017' },
        { name: 'B.Sc. Biotechnology', detail: 'University of the Western Cape, 2007' },
        { name: 'Software Development Bootcamp', detail: 'Codespace Academy, 2024' },
      ],
    },
  },
  contact: {
    heading: 'Ask me about any of it.',
  },
  footer: {
    /** Shown only on a build that went through the pipeline. */
    lead: 'How this version was published:',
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
