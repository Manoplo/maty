import { useState } from 'react'
import { AppUpdate } from '../features/app-update/app-update'
import { StorageNotice } from '../features/storage-notice/storage-notice'
import {
  completeModule,
  isComplete,
  saveProfile,
  saveSession,
  setSound,
  type ProfileDetails,
  type Saved,
} from '../lib/saved-data'
import { commit, load } from '../lib/storage'
import { AlbumView } from '../views/album-view/album-view'
import { UpdateNeeded } from '../views/update-needed/update-needed'
import { Who } from '../views/who/who'
import './app.css'

export function App() {
  const [{ data, status }, setLoaded] = useState(load)
  // No se guarda: en cada acceso se pregunta quién juega.
  const [currentId, setCurrentId] = useState<string | null>(null)

  const change = (apply: (data: Saved) => Saved) => setLoaded(commit({ data, status }, apply))

  const profile = data.profiles.filter(isComplete).find((p) => p.id === currentId)

  const saveAndChoose = (details: ProfileDetails, id: string = crypto.randomUUID()) => {
    change((d) => saveProfile(d, id, details))
    setCurrentId(id)
  }

  return (
    <>
      {status === 'newer' ? (
        <UpdateNeeded />
      ) : profile ? (
        <AlbumView
          key={profile.id}
          profile={profile}
          onLeave={() => setCurrentId(null)}
          onMaster={(m) => change((d) => completeModule(d, profile.id, m.id, new Date().toISOString()))}
          onSaveSession={(m, session) =>
            change((d) => saveSession(d, profile.id, m.id, session, new Date().toISOString()))
          }
          onSound={(sound) => change((d) => setSound(d, profile.id, sound))}
        />
      ) : (
        <Who profiles={data.profiles} onChoose={setCurrentId} onSave={saveAndChoose} />
      )}
      <div className="notices">
        {(status === 'recovered' || status === 'unsaved') && <StorageNotice status={status} />}
        <AppUpdate />
      </div>
    </>
  )
}
