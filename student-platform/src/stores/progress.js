import { reactive } from 'vue'

const key = 'hawkins-lab-progress-v1'
const progress = reactive({})

try {
  const saved = JSON.parse(localStorage.getItem(key))
  if (saved && typeof saved === 'object') {
    for (const [week, record] of Object.entries(saved)) {
      if (/^week-\d{2}-[a-z-]+$/.test(week) && Number.isInteger(record?.last) && Array.isArray(record.seen)) {
        progress[week] = { last: record.last, seen: record.seen.filter(Number.isInteger) }
      }
    }
  }
} catch { /* The lesson still works with storage disabled. */ }

function persist() {
  try { localStorage.setItem(key, JSON.stringify(progress)) } catch { /* Keep this session in memory. */ }
}

export function useProgress() {
  function visit(week, slide) {
    const prior = progress[week]?.seen ?? []
    progress[week] = { last: slide, seen: [...new Set([...prior, slide])] }
    persist()
  }

  function clear(week) {
    for (const id of week ? [week] : Object.keys(progress)) delete progress[id]
    persist()
  }

  return { progress, visit, clear }
}
