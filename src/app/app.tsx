import { useState } from 'react'
import { AppUpdate } from '../features/app-update/app-update'
import { StorageNotice } from '../features/storage-notice/storage-notice'
import {
  completeModule,
  isComplete,
  recordAccount,
  recordFact,
  saveProfile,
  saveSession,
  setSound,
  setSubtraction,
  type ProfileDetails,
  type Saved,
} from '../lib/saved-data'
import { commit, load } from '../lib/storage'
import { HomeView } from '../views/home-view/home-view'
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
        <HomeView
          key={profile.id}
          profile={profile}
          onLeave={() => setCurrentId(null)}
          onMaster={(m) => change((d) => completeModule(d, profile.id, m.id, new Date().toISOString()))}
          onSaveSession={(m, session) =>
            change((d) => saveSession(d, profile.id, m.id, session, new Date().toISOString()))
          }
          onAccount={(op, session, correct) => change((d) => recordAccount(d, profile.id, op, session, correct))}
          onMethod={(method) => change((d) => setSubtraction(d, profile.id, method))}
          onFact={(a, b, correct) => change((d) => recordFact(d, profile.id, a, b, correct))}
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
