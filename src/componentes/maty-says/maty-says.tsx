import { useRef, type ReactNode } from 'react'
import { Maty } from '../maty/maty'
import type { Mood } from '../maty/maty.utils'
import { ReadAloud } from '../read-aloud/read-aloud'
import { useWrittenText } from '../read-aloud/read-aloud.utils'
import './maty-says.css'

/** Maty con bocadillo. Sin contenido no aparece: no interrumpe mientras se piensa. */
export function MatySays({ children, mood = 'idle' }: { children?: ReactNode; mood?: Mood }) {
  const region = useRef<HTMLDivElement>(null)
  const text = useWrittenText(region, '.bubble p')

  return (
    // La región permanece para que los lectores de pantalla anuncien lo que llega.
    <div className="maty-says" role="status" ref={region}>
      {children && (
        <>
          <Maty mood={mood} />
          <div className="bubble">{children}</div>
          <ReadAloud text={text} />
        </>
      )}
    </div>
  )
}
