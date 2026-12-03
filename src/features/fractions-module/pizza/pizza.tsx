import type { KeyboardEvent } from 'react'
import { at } from '../../../lib/at'
import { slicePath } from './pizza.utils'
import './pizza.css'

/** Una pizza partida en trozos iguales. Con `onToggle`, los trozos se pueden tocar. */
export function Pizza({
  painted,
  label,
  delay,
  onToggle,
}: {
  /** Un valor por trozo: si está pintado. */
  painted: boolean[]
  /** Vacío si la pizza solo acompaña a un texto que ya la describe. */
  label: string
  /** Si se indica, los trozos pintados entran de uno en uno a partir de ese segundo. */
  delay?: number
  onToggle?: (index: number) => void
}) {
  const touch = (index: number) =>
    onToggle && {
      role: 'button',
      tabIndex: 0,
      'aria-label': `Trozo ${index + 1}`,
      'aria-pressed': painted[index],
      onClick: () => onToggle(index),
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onToggle(index)
      },
    }

  return (
    <svg
      className="pizza"
      viewBox="0 0 200 200"
      {...(label ? { role: onToggle ? 'group' : 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {painted.map((on, i) => (
        <path
          key={i}
          className={`slice${on ? ' on' : ''}${onToggle ? ' touch' : ''}${delay === undefined || !on ? '' : ' mark-slice'}`}
          style={delay === undefined || !on ? undefined : at(delay + i * 0.35)}
          d={slicePath(i, painted.length)}
          {...touch(i)}
        />
      ))}
    </svg>
  )
}
