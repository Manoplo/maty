import type { Net } from '../../../data/generate-solids'
import './solid-net.css'

const NET_PATHS: Record<Net, string> = {
  // En cruz: seis cuadrados iguales.
  cube: 'M77 10h46v46h-46zM31 56h46v46h-46zM77 56h46v46h-46zM123 56h46v46h-46zM77 102h46v46h-46zM77 148h46v46h-46z',
  'square-pyramid': 'M70 70h60v60h-60zM70 70L100 10L130 70M130 70L190 100L130 130M130 130L100 190L70 130M70 130L10 100L70 70',
  'triangular-prism': 'M25 60h50v80h-50zM75 60h50v80h-50zM125 60h50v80h-50zM75 60L100 17L125 60M75 140L100 183L125 140',
  cylinder: 'M25 66h150v68h-150zM76 42a24 24 0 1 0 48 0a24 24 0 1 0 -48 0M76 158a24 24 0 1 0 48 0a24 24 0 1 0 -48 0',
  cone: 'M100 20L22 65A90 90 0 0 0 178 65ZM70 140a30 30 0 1 0 60 0a30 30 0 1 0 -60 0',
}

/** El desarrollo de un cuerpo: todas sus piezas extendidas. */
export function SolidNet({ net }: { net: Net }) {
  return (
    <svg className="solid-net" viewBox="0 0 200 204" role="img" aria-label="Las piezas de un cuerpo extendidas">
      <path d={NET_PATHS[net]} />
    </svg>
  )
}
