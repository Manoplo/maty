import {
  PRODUCTS_GUIDED,
  productsCheck,
  productsPrompt,
  productsSeries,
  productsSolve,
} from '../../data/generate-products'
import { PRODUCTS_SAY } from '../../data/products-lesson'
import { defineModule } from '../module-player/module-content'
import { ProductsExercise } from './products-exercise/products-exercise'
import { GroupsProblemScene } from './scenes/groups-problem-scene/groups-problem-scene'
import { OneDigitScene } from './scenes/one-digit-scene/one-digit-scene'
import { OrderScene } from './scenes/order-scene/order-scene'
import { PartialsScene } from './scenes/partials-scene/partials-scene'
import { SplitScene } from './scenes/split-scene/split-scene'
import { ZerosScene } from './scenes/zeros-scene/zeros-scene'

/** Módulo 5 de 3.º: Multiplicar números grandes. */
export const productsModule = defineModule({
  steps: [
    { say: PRODUCTS_SAY.zeros, Scene: ZerosScene },
    { say: PRODUCTS_SAY.split, Scene: SplitScene },
    { say: PRODUCTS_SAY.column, Scene: OneDigitScene },
    { say: PRODUCTS_SAY.partials, Scene: PartialsScene },
    { say: PRODUCTS_SAY.order, Scene: OrderScene },
    { say: PRODUCTS_SAY.problem, Scene: GroupsProblemScene },
  ],
  guided: PRODUCTS_GUIDED,
  series: productsSeries,
  prompt: productsPrompt,
  check: productsCheck,
  solve: productsSolve,
  Exercise: ProductsExercise,
})
