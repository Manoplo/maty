import type { SubtractionMethod } from '../../lib/account-session'
import { linesModule } from '../lines-module/lines-module'
import type { ModuleContent } from '../module-player/module-content'
import { numbersModule } from '../numbers-module/numbers-module'
import { sumsModule } from '../sums-module/sums-module'

interface Options {
  method: SubtractionMethod
}

/** Los módulos con contenido, por su id en `curriculum.ts`. */
const MODULE_CONTENT: Partial<Record<string, (options: Options) => ModuleContent>> = {
  'c3-numeros': () => numbersModule,
  'c3-sumas-restas': ({ method }) => sumsModule(method),
  'c3-rectas-angulos': () => linesModule,
}

export const hasContent = (id: string) => id in MODULE_CONTENT

export const moduleContent = (id: string, options: Options) => MODULE_CONTENT[id]?.(options)
