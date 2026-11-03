import { useEffect, useState } from 'react'
import { MODULES, type Module } from '../data/curriculum'
import { load, save } from '../lib/storage'
import { AlbumView } from '../views/album-view/album-view'
import { Who } from '../views/who/who'

export function App() {
  const [data, setData] = useState(load)

  useEffect(() => save(data), [data])

  const profile = data.profiles.find((p) => p.id === data.currentId) ?? null
  const done = (profile && data.done[profile.id]) || []
  const total = Object.values(MODULES)
    .flat()
    .filter((m) => done.includes(m.id)).length

  const addProfile = (name: string, color: string) => {
    const p = { id: crypto.randomUUID(), name, color }
    setData((d) => ({ ...d, profiles: [...d.profiles, p], currentId: p.id }))
  }
  const choose = (id: string | null) => setData((d) => ({ ...d, currentId: id }))
  const master = (m: Module) => {
    if (!profile) return
    setData((d) => ({
      ...d,
      done: { ...d.done, [profile.id]: [...new Set([...(d.done[profile.id] ?? []), m.id])] },
    }))
  }

  if (!profile) return <Who profiles={data.profiles} onChoose={choose} onAdd={addProfile} />

  return (
    <AlbumView profile={profile} done={done} total={total} onChoose={choose} onMaster={master} />
  )
}
