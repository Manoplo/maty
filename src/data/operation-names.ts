import type { Operation, SubtractionMethod } from '../lib/account-session'

export const OPERATION_NAMES: Record<Operation, { plural: string; sign: string; prompt: string }> = {
  sum: { plural: 'Sumas', sign: '+', prompt: 'Haz la suma' },
  subtraction: { plural: 'Restas', sign: '−', prompt: 'Haz la resta' },
}

export const METHOD_OPTIONS: { value: SubtractionMethod; label: string }[] = [
  { value: 'add-to-subtrahend', label: 'Me llevo 1 abajo' },
  { value: 'borrow', label: 'Pido prestado arriba' },
]
