/**
 * All copy on the site. This is the only file to edit for text.
 * Anything not supplied yet is a `todo(...)`: it is hidden in production,
 * shown as a dashed marker in `npm run dev`, and never filled with a guess.
 */
export type Supplied = { readonly status: 'ready'; readonly value: string }
export type Todo = { readonly status: 'todo'; readonly need: string }
export type MaybeSupplied = Supplied | Todo

const ready = (value: string): Supplied => ({ status: 'ready', value })
const todo = (need: string): Todo => ({ status: 'todo', need })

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
  certifications,
} as const
