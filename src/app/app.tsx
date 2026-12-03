import { useState } from 'react'
import { MatyLookContext } from '../componentes/maty/maty-look-context'
import { AppUpdate } from '../features/app-update/app-update'
import { StorageNotice } from '../features/storage-notice/storage-notice'
import {
  completeModule,
  isComplete,
  markSeen,
  recordAccount,
  recordFact,
  saveProfile,
  saveSession,
  setSound,
  setSubtraction,
  unlockAchievements,
  wearReward,
  type ProfileDetails,
  type Saved,
} from '../lib/saved-data'
import { commit, load } from '../lib/storage'
import { HomeView } from '../views/home-view/home-view'
import { UpdateNeeded } from '../views/update-needed/update-needed'
import { Who } from '../views/who/who'
import './app.css'

/** Añade, si lo hay, el resultado de la tabla acertado en el mismo guardado. */
const withFact = (data: Saved, profileId: string, fact?: [number, number] | null) =>
  fact ? recordFact(data, profileId, ...fact, true) : data

export function App() {
  const [{ data, status }, setLoaded] = useState(load)
  // No se guarda: en cada acceso se pregunta quién juega.
  const [currentId, setCurrentId] = useState<string | null>(null)

  // Tras cada cambio se anotan los logros que se acaban de ganar.
  const change = (apply: (data: Saved) => Saved, profileId = currentId) =>
    setLoaded(
      commit({ data, status }, (d) => {
        const next = apply(d)
        return profileId ? unlockAchievements(next, profileId, new Date().toISOString()) : next
      }),
    )

  const profile = data.profiles.filter(isComplete).find((p) => p.id === currentId)

  // Al entrar también se revisan: lo practicado antes de que hubiera logros cuenta.
  const choose = (id: string) => {
    change((d) => d, id)
    setCurrentId(id)
  }

  const saveAndChoose = (details: ProfileDetails, id: string = crypto.randomUUID()) => {
    change((d) => saveProfile(d, id, details), id)
    setCurrentId(id)
  }

  return (
    <>
      {status === 'newer' ? (
        <UpdateNeeded />
      ) : profile ? (
        <MatyLookContext value={profile.look}>
          <HomeView
            key={profile.id}
            profile={profile}
            onLeave={() => setCurrentId(null)}
            onMaster={(m) => change((d) => completeModule(d, profile.id, m.id, new Date().toISOString()))}
            onSaveSession={(m, session, fact) =>
              change((d) =>
                withFact(saveSession(d, profile.id, m.id, session, new Date().toISOString()), profile.id, fact),
              )
            }
            onAccount={(op, session, correct, fact) =>
              change((d) => withFact(recordAccount(d, profile.id, op, session, correct), profile.id, fact))
            }
            onMethod={(method) => change((d) => setSubtraction(d, profile.id, method))}
            onFact={(a, b, correct) => change((d) => recordFact(d, profile.id, a, b, correct))}
            onSound={(sound) => change((d) => setSound(d, profile.id, sound))}
            onSeen={(ids, wear) =>
              change((d) => {
                const seen = markSeen(d, profile.id, ids)
                return wear ? wearReward(seen, profile.id, wear) : seen
              })
            }
            onWear={(reward) => change((d) => wearReward(d, profile.id, reward))}
          />
        </MatyLookContext>
      ) : (
        <Who profiles={data.profiles} onChoose={choose} onSave={saveAndChoose} />
      )}
      <div className="notices">
        {(status === 'recovered' || status === 'unsaved') && <StorageNotice status={status} />}
        <AppUpdate />
      </div>
    </>
  )
}
