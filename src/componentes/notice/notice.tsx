import type { ReactNode } from 'react'
import './notice.css'

export function Notice({ children, actions }: { children: ReactNode; actions: ReactNode }) {
  return (
    <div className="notice" role="status">
      <p>{children}</p>
      <div className="actions">{actions}</div>
    </div>
  )
}
