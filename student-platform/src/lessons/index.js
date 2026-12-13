import { weeks } from './weeks.js'

// Register each classroom-ready lesson here when its materials are complete.
const entries = import.meta.glob('./week-*/index.js', { eager: true, import: 'default' })
export const availableLessons = Object.fromEntries(
  weeks.filter(week => week.status === 'available' && entries[`./${week.id}/index.js`])
    .map(week => [week.id, { ...week, ...entries[`./${week.id}/index.js`] }])
)
