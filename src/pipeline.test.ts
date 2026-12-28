import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { content } from './content'

const FOLDER = '.github/workflows'
const files = readdirSync(FOLDER)
const read = (name: string): string => readFileSync(`${FOLDER}/${name}`, 'utf8')
const jobsIn = (name: string): string[] =>
  [...(read(name).split('\njobs:\n')[1] ?? '').matchAll(/^ {2}([\w-]+):$/gm)].flatMap(([, job]) => (job ? [job] : []))

describe('the pipeline drawn in the footer is the pipeline in the repo', () => {
  test('every box except the gate is a job', () => {
    const jobs = jobsIn('deploy.yml')
    const boxes = content.footer.diagram.nodes.map(({ id }) => id).filter((id) => id !== 'approval')
    expect(boxes.filter((box) => !jobs.includes(box))).toEqual([])
  })

  test.each([
    ['deploy.yml', 'deploy'],
    ['rollback.yml', 'rollback'],
  ])('%s cannot touch production outside the protected environment', (file, job) => {
    const block = read(file).split(`\n  ${job}:\n`)[1]?.split(/\n {2}\w+:\n/)[0]
    expect(block).toMatch(/^ {4}environment: production\b/m)
  })
})

test('the Cloudflare credentials are used only by jobs behind the approval', () => {
  expect(files.filter((file) => read(file).includes('CLOUDFLARE_')).sort()).toEqual(['deploy.yml', 'rollback.yml'])
})

test.each(files)('%s pins every action to a commit', (file) => {
  const uses = [...read(file).matchAll(/uses: (\S+)/g)].map(([, action = '']) => action)
  expect(uses.filter((action) => !action.startsWith('./') && !/@[0-9a-f]{40}$/.test(action))).toEqual([])
})
