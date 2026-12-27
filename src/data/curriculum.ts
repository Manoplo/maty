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

// 1.º sigue el currículo de la Comunidad de Madrid. Los siete primeros tienen lección;
// el resto son de ejemplo y conservan sus ids.
const FIRST_LESSONS: Module[] = [
  { id: 'c1-numeros-9', title: 'Los números hasta el 9' },
  { id: 'c1-sumas-restas-9', title: 'Sumar y restar hasta 9' },
  { id: 'c1-decenas', title: 'Los números hasta el 99' },
  { id: 'c1-sumas-restas-99', title: 'Sumas y restas hasta 99' },
  { id: 'c1-grupos-iguales', title: 'Sumar igual y repartir' },
  { id: 'c1-medir', title: 'Medir y comparar' },
  { id: 'c1-orientacion', title: 'Delante, detrás, cerca y lejos' },
]

// 4.º sigue la programación de la Comunidad de Madrid (ver maty-roadmap.md): sus doce
// unidades, con la 7 y la 12 partidas en dos módulos.
const FOURTH: Module[] = [
  { id: 'c4-numeros', title: 'Números de cinco cifras' },
  { id: 'c4-sumas-restas', title: 'Sumas y restas grandes' },
  { id: 'c4-multiplicacion', title: 'La multiplicación' },
  { id: 'c4-estadistica', title: 'Tablas y gráficos' },
  { id: 'c4-division', title: 'La división' },
  { id: 'c4-fracciones', title: 'Fracciones' },
  { id: 'c4-decimales', title: 'Décimas y centésimas' },
  { id: 'c4-dinero', title: 'Euros y céntimos' },
  { id: 'c4-rectas-circunferencia', title: 'Rectas, polígonos y circunferencia' },
  { id: 'c4-tiempo', title: 'La medida del tiempo' },
  { id: 'c4-longitud', title: 'Medir longitudes' },
  { id: 'c4-capacidad-masa', title: 'Capacidad y masa' },
  { id: 'c4-areas', title: 'Triángulos, cuadriláteros y áreas' },
  { id: 'c4-cuerpos', title: 'Cuerpos geométricos' },
]

const FIRST: Module[] = [
  ...FIRST_LESSONS,
  { id: 'c1-m6', title: 'Figuras planas' },
  { id: 'c1-m7', title: 'Los días y las horas' },
  { id: 'c1-m8', title: 'Recuento y gráficos' },
]

/** Módulos con lección hecha. Los demás son de ejemplo. */
export const LESSON_IDS: ReadonlySet<string> = new Set([...FIRST_LESSONS, ...THIRD, ...FOURTH].map((m) => m.id))

// Los cursos sin empezar siguen con módulos de ejemplo.
export const MODULES: Record<Course, Module[]> = {
  1: FIRST,
  2: make(2, ['Decenas y unidades', 'Sumas con llevadas', 'Restas con llevadas', 'Las tablas del 2, 5 y 10', 'Medir con la regla', 'Monedas y euros', 'Figuras y cuerpos']),
  3: THIRD,
  4: FOURTH,
  5: make(5, ['Números decimales', 'Operar con decimales', 'Fracciones equivalentes', 'Porcentajes', 'Superficie y área', 'Proporcionalidad', 'Gráficos y estadística']),
  6: make(6, ['Números negativos', 'Divisibilidad', 'Potencias y raíces', 'Fracciones y decimales', 'Volumen', 'Escalas y mapas', 'Media y moda']),
}
