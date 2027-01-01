import { useCallback, useEffect, useState } from 'react'
import { levels } from '../data/levels'
import { allSkills } from '../data/skills'
import { projects } from '../data/projects'

const KEY = 'hema-journey-v1'
const empty = { visited: [], collected: [], position: null }
const levelIds = levels.map((l) => l.id)
const projectIds = projects.map((p) => p.id)

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    const p = saved?.position
    return {
      visited: (saved?.visited || []).filter((v) => levelIds.includes(v) || projectIds.includes(v)),
      collected: (saved?.collected || []).filter((s) => allSkills.includes(s)),
      position: Number.isFinite(p?.x) && Number.isFinite(p?.y) ? p : null
    }
  } catch {
    return empty
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress))
    } catch {
      /* private mode: the game still works, progress is just not kept */
    }
  }, [progress])

  const add = (field, value) =>
    setProgress((p) => (p[field].includes(value) ? p : { ...p, [field]: [...p[field], value] }))

  const visit = useCallback((id) => add('visited', id), [])
  const collect = useCallback((skill) => add('collected', skill), [])
  const savePosition = useCallback(
    (position) =>
      setProgress((p) => (p.position?.x === position.x && p.position?.y === position.y ? p : { ...p, position })),
    []
  )
  const reset = useCallback(() => setProgress(empty), [])

  const explored = levelIds.filter((id) => progress.visited.includes(id)).length
  const started = progress.visited.length > 0 || progress.collected.length > 0

  return { progress, explored, started, visit, collect, savePosition, reset }
}
