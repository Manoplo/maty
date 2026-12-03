export type Course = 1 | 2 | 3 | 4 | 5 | 6

export interface Module {
  id: string
  title: string
}

export const COURSES: Course[] = [1, 2, 3, 4, 5, 6]

const make = (course: Course, titles: string[]): Module[] =>
  titles.map((title, i) => ({ id: `c${course}-m${i + 1}`, title }))

// 3.º destilado de programaciones reales (ver maty-roadmap.md). Los ids son estables
// para que reordenar módulos no mueva los cromos ya pegados.
const THIRD: Module[] = [
  { id: 'c3-numeros', title: 'Números hasta el 9.999' },
  { id: 'c3-sumas-restas', title: 'Sumas y restas' },
  { id: 'c3-rectas-angulos', title: 'Rectas y ángulos' },
  { id: 'c3-multiplicacion', title: 'Las tablas de multiplicar' },
  { id: 'c3-multiplicar', title: 'Multiplicar números grandes' },
  { id: 'c3-repartir', title: 'Dividir es repartir' },
  { id: 'c3-divisiones', title: 'Practicar la división' },
  { id: 'c3-figuras', title: 'Figuras planas' },
  { id: 'c3-longitud', title: 'Medir longitudes' },
  { id: 'c3-capacidad-masa', title: 'Capacidad y peso' },
  { id: 'c3-tiempo-dinero', title: 'El reloj y el dinero' },
  { id: 'c3-cuerpos', title: 'Cuerpos geométricos' },
  { id: 'c3-fracciones', title: 'Mitades y fracciones' },
  { id: 'c3-graficos-azar', title: 'Gráficos y azar' },
]

/** Módulos con lección hecha. Los de los demás cursos son de ejemplo. */
export const LESSON_IDS: ReadonlySet<string> = new Set(THIRD.map((m) => m.id))

// El resto de cursos siguen con módulos de ejemplo.
export const MODULES: Record<Course, Module[]> = {
  1: make(1, ['Contar hasta 20', 'Los números hasta el 99', 'Sumar sin llevar', 'Restar con dibujos', 'Más que, menos que', 'Figuras planas', 'Las horas en punto']),
  2: make(2, ['Decenas y unidades', 'Sumas con llevadas', 'Restas con llevadas', 'Las tablas del 2, 5 y 10', 'Medir con la regla', 'Monedas y euros', 'Figuras y cuerpos']),
  3: THIRD,
  4: make(4, ['Números hasta 100.000', 'Multiplicar por dos cifras', 'Dividir entre una cifra', 'Fracciones', 'Decimales y euros', 'Ángulos', 'Perímetro']),
  5: make(5, ['Números decimales', 'Operar con decimales', 'Fracciones equivalentes', 'Porcentajes', 'Superficie y área', 'Proporcionalidad', 'Gráficos y estadística']),
  6: make(6, ['Números negativos', 'Divisibilidad', 'Potencias y raíces', 'Fracciones y decimales', 'Volumen', 'Escalas y mapas', 'Media y moda']),
}
