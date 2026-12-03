import { useState } from 'react'
import { MODULES, type Module } from '../../data/curriculum'
import { AchievementCelebration } from '../../features/achievement-celebration/achievement-celebration'
import { AccountsMenu } from '../../features/accounts-menu/accounts-menu'
import { CourseAlbum } from '../../features/course-album/course-album'
import { MainBar, type Tab } from '../../features/main-bar/main-bar'
import { moduleContent } from '../../features/module-registry/module-registry'
import { TimesTable, type Cell } from '../../features/times-table/times-table'
import type { AccountSession, Operation, SubtractionMethod } from '../../lib/account-session'
import type { Session } from '../../lib/module-session'
import {
  completedIds,
  unseenAchievements,
  type CompleteProfile,
  type Profile,
  type ProfileDetails,
} from '../../lib/saved-data'
import { AccountsView } from '../accounts-view/accounts-view'
import { AchievementsView } from '../achievements-view/achievements-view'
import { ModuleView } from '../module-view/module-view'
import { SettingsView } from '../settings-view/settings-view'
import { TablePractice } from '../table-practice/table-practice'

/** Inicio de un perfil: álbumes por curso, cuentas y tabla pitagórica, y las sesiones que abren. */
export function HomeView({
  profile,
  profiles,
  onLeave,
  onEdit,
  onMaster,
  onSaveSession,
  onAccount,
  onMethod,
  onFact,
  onSound,
  onSeen,
  onAdopt,
  onTheme,
  onWear,
}: {
  profile: CompleteProfile
  profiles: Profile[]
  onLeave: () => void
  onEdit: (details: ProfileDetails) => void
  onMaster: (m: Module) => void
  onSaveSession: (m: Module, session: Session | null, fact?: [number, number] | null) => void
  onAccount: (op: Operation, session: AccountSession, correct: boolean, fact: [number, number] | null) => void
  onMethod: (method: SubtractionMethod) => void
  onFact: (a: number, b: number, correct: boolean) => void
  onSound: (sound: boolean) => void
  /** Cierra la celebración de unos logros. */
  onSeen: (ids: string[]) => void
  /** La cierra estrenando lo que trae el logro. */
  onAdopt: (achievementId: string) => void
  onTheme: (themeId: string) => void
  /** Pone o quita una recompensa. */
  onWear: (rewardId: string) => void
}) {
  const [tab, setTab] = useState<Tab>(profile.course)
  const [open, setOpen] = useState<Module | null>(null)
  const [account, setAccount] = useState<{ op: Operation; session: AccountSession } | null>(null)
  const [fresh, setFresh] = useState<string | null>(null)
  const [cell, setCell] = useState<Cell>({ a: 2, b: 2 })
  const [table, setTable] = useState<number | null>(null)

  const done = completedIds(profile)
  const total = Object.values(MODULES)
    .flat()
    .filter((m) => done.includes(m.id)).length

  const pending = unseenAchievements(profile)

  const screen = () => {
    if (account) {
      return (
        <AccountsView
          key={`${account.op}-${account.session.seed}`}
          op={account.op}
          initial={account.session}
          method={profile.subtraction}
          sound={profile.sound}
          onResolve={(session, correct, fact) => onAccount(account.op, session, correct, fact)}
          onMethod={onMethod}
          onSound={onSound}
          onExit={() => setAccount(null)}
        />
      )
    }

    if (table) {
      return (
        <TablePractice
          table={table}
          facts={profile.facts}
          sound={profile.sound}
          onResolve={onFact}
          onSound={onSound}
          onExit={() => setTable(null)}
        />
      )
    }

    const content = open && moduleContent(open.id, { method: profile.subtraction })

    if (open && content && typeof tab === 'number') {
      return (
        <ModuleView
          key={open.id}
          module={open}
          index={MODULES[tab].indexOf(open)}
          content={content}
          progress={profile.modules[open.id]}
          sound={profile.sound}
          method={profile.subtraction}
          onMethod={onMethod}
          onSave={(session, fact) => onSaveSession(open, session, fact)}
          onSound={onSound}
          onExit={(collected) => {
            setFresh(collected ? open.id : null)
            setOpen(null)
          }}
        />
      )
    }

    return (
      <>
        <MainBar profile={profile} total={total} tab={tab} onTab={setTab} onLeave={onLeave} />
        <main>
          {tab === 'settings' ? (
            <SettingsView
              profile={profile}
              profiles={profiles}
              onSave={onEdit}
              onSound={onSound}
              onMethod={onMethod}
              onTheme={onTheme}
            />
          ) : tab === 'achievements' ? (
            <AchievementsView profile={profile} onWear={onWear} />
          ) : tab === 'accounts' ? (
            <AccountsMenu
              course={profile.course}
              arithmetic={profile.arithmetic}
              onStart={(op, level) => setAccount({ op, session: { level, seed: Date.now(), results: [] } })}
              onResume={(op) => {
                const session = profile.arithmetic[op]?.session
                if (session) setAccount({ op, session })
              }}
            />
          ) : tab === 'table' ? (
            <TimesTable facts={profile.facts} selected={cell} onSelect={setCell} onPractice={setTable} />
          ) : (
            <CourseAlbum
              key={tab}
              course={tab}
              profile={profile}
              fresh={fresh}
              onOpen={setOpen}
              onMaster={(m) => {
                onMaster(m)
                setFresh(m.id)
              }}
              onPeelEnd={() => setFresh(null)}
            />
          )}
        </main>
      </>
    )
  }

  return (
    <>
      {screen()}
      {/* Durante un módulo se espera: la celebración no pisa la entrega del cromo. */}
      {pending.length > 0 && !open && (
        <AchievementCelebration
          pending={pending}
          gender={profile.gender}
          sound={profile.sound}
          onSeen={onSeen}
          onAdopt={onAdopt}
        />
      )}
    </>
  )
}
