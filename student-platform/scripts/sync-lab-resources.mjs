import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const platform = fileURLToPath(new URL('../', import.meta.url))
const lab = resolve(platform, '../practical-labs/week-01-machine-learning')

// Explicit allowlist. Captain files stay outside the Vite root.
const assets = {
  'datasets/week-01-attendance.csv': 'datasets/attendance.csv',
  'labs/week-01/attendance-starter.ipynb': 'starter/attendance-starter.ipynb',
  'labs/week-01/student-worksheet.md': 'student-worksheet.md',
  'labs/week-01/challenge-brief.md': 'challenge-brief.md',
}
for (const [dest, source] of Object.entries(assets)) {
  const target = resolve(platform, 'public', dest)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(resolve(lab, source), target)
}
