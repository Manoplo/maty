import type { ModuleContent } from '../module-player/module-content'
import { numbersModule } from '../numbers-module/numbers-module'

/** Los módulos con contenido, por su id en `curriculum.ts`. */
export const MODULE_CONTENT: Partial<Record<string, ModuleContent>> = {
  'c3-numeros': numbersModule,
}
