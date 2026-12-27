import type { SubtractionMethod } from '../../lib/account-session'
import { capacityModule } from '../capacity-module/capacity-module'
import { chartsModule } from '../charts-module/charts-module'
import { divisionsModule } from '../divisions-module/divisions-module'
import { firstColumnsModule } from '../first-columns-module/first-columns-module'
import { firstGroupsModule } from '../first-groups-module/first-groups-module'
import { firstMeasuresModule } from '../first-measures-module/first-measures-module'
import { firstNumbersModule } from '../first-numbers-module/first-numbers-module'
import { firstSpaceModule } from '../first-space-module/first-space-module'
import { firstSumsModule } from '../first-sums-module/first-sums-module'
import { firstTensModule } from '../first-tens-module/first-tens-module'
import { fourthNumbersModule } from '../fourth-numbers-module/fourth-numbers-module'
import { fourthSumsModule } from '../fourth-sums-module/fourth-sums-module'
import { fourthProductsModule } from '../fourth-products-module/fourth-products-module'
import { fourthStatsModule } from '../fourth-stats-module/fourth-stats-module'
import { fourthDivisionModule } from '../fourth-division-module/fourth-division-module'
import { fourthFractionsModule } from '../fourth-fractions-module/fourth-fractions-module'
import { fourthDecimalsModule } from '../fourth-decimals-module/fourth-decimals-module'
import { fourthMoneyModule } from '../fourth-money-module/fourth-money-module'
import { fourthGeometryModule } from '../fourth-geometry-module/fourth-geometry-module'
import { fourthTimeModule } from '../fourth-time-module/fourth-time-module'
import { fourthLengthsModule } from '../fourth-lengths-module/fourth-lengths-module'
import { fourthCapacityModule } from '../fourth-capacity-module/fourth-capacity-module'
import { fourthAreasModule } from '../fourth-areas-module/fourth-areas-module'
import { fourthSolidsModule } from '../fourth-solids-module/fourth-solids-module'
import { fractionsModule } from '../fractions-module/fractions-module'
import { lengthsModule } from '../lengths-module/lengths-module'
import { linesModule } from '../lines-module/lines-module'
import type { ModuleContent } from '../module-player/module-content'
import { numbersModule } from '../numbers-module/numbers-module'
import { productsModule } from '../products-module/products-module'
import { shapesModule } from '../shapes-module/shapes-module'
import { sharingModule } from '../sharing-module/sharing-module'
import { solidsModule } from '../solids-module/solids-module'
import { sumsModule } from '../sums-module/sums-module'
import { tablesModule } from '../tables-module/tables-module'
import { timeMoneyModule } from '../time-money-module/time-money-module'

interface Options {
  method: SubtractionMethod
}

/** Los módulos con contenido, por su id en `curriculum.ts`. */
const MODULE_CONTENT: Partial<Record<string, (options: Options) => ModuleContent>> = {
  'c1-numeros-9': () => firstNumbersModule,
  'c1-sumas-restas-9': () => firstSumsModule,
  'c1-decenas': () => firstTensModule,
  'c1-sumas-restas-99': ({ method }) => firstColumnsModule(method),
  'c1-grupos-iguales': () => firstGroupsModule,
  'c1-medir': () => firstMeasuresModule,
  'c1-orientacion': () => firstSpaceModule,
  'c4-numeros': () => fourthNumbersModule,
  'c4-sumas-restas': ({ method }) => fourthSumsModule(method),
  'c4-multiplicacion': () => fourthProductsModule,
  'c4-estadistica': () => fourthStatsModule,
  'c4-division': () => fourthDivisionModule,
  'c4-fracciones': () => fourthFractionsModule,
  'c4-decimales': () => fourthDecimalsModule,
  'c4-dinero': () => fourthMoneyModule,
  'c4-rectas-circunferencia': () => fourthGeometryModule,
  'c4-tiempo': () => fourthTimeModule,
  'c4-longitud': () => fourthLengthsModule,
  'c4-capacidad-masa': () => fourthCapacityModule,
  'c4-areas': () => fourthAreasModule,
  'c4-cuerpos': () => fourthSolidsModule,
  'c3-numeros': () => numbersModule,
  'c3-sumas-restas': ({ method }) => sumsModule(method),
  'c3-rectas-angulos': () => linesModule,
  'c3-multiplicacion': () => tablesModule,
  'c3-multiplicar': () => productsModule,
  'c3-repartir': () => sharingModule,
  'c3-divisiones': () => divisionsModule,
  'c3-figuras': () => shapesModule,
  'c3-longitud': () => lengthsModule,
  'c3-capacidad-masa': () => capacityModule,
  'c3-tiempo-dinero': () => timeMoneyModule,
  'c3-cuerpos': () => solidsModule,
  'c3-fracciones': () => fractionsModule,
  'c3-graficos-azar': () => chartsModule,
}

export const hasContent = (id: string) => id in MODULE_CONTENT

export const moduleContent = (id: string, options: Options) => MODULE_CONTENT[id]?.(options)
