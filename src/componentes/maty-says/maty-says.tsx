import type { ReactNode } from 'react'
import { Maty } from '../maty/maty'
import type { Mood } from '../maty/maty.utils'
import './maty-says.css'

/** Maty con bocadillo. Sin contenido no aparece: no interrumpe mientras se piensa. */
export function MatySays({ children, mood = 'idle' }: { children?: ReactNode; mood?: Mood }) {
  return (
    // La región permanece para que los lectores de pantalla anuncien lo que llega.
    <div className="maty-says" role="status">
      {children && (
        <>
          <Maty mood={mood} />
          <div className="bubble">{children}</div>
        </>
      )}
    </div>
  )
}
