export type Course = 1 | 2 | 3 | 4 | 5 | 6

export interface Module {
  id: string
  title: string
}

export const COURSES: Course[] = [1, 2, 3, 4, 5, 6]

const make = (course: Course, titles: string[]): Module[] =>
  titles.map((title, i) => ({ id: `c${course}-m${i + 1}`, title }))

// Módulos de ejemplo (provisionales): sustituir por el currículo real.
export const MODULES: Record<Course, Module[]> = {
  1: make(1, ['Contar hasta 20', 'Los números hasta el 99', 'Sumar sin llevar', 'Restar con dibujos', 'Más que, menos que', 'Figuras planas', 'Las horas en punto']),
  2: make(2, ['Decenas y unidades', 'Sumas con llevadas', 'Restas con llevadas', 'Las tablas del 2, 5 y 10', 'Medir con la regla', 'Monedas y euros', 'Figuras y cuerpos']),
  3: make(3, ['Multiplicar por 2 y 3', 'Las tablas del 4 y 5', 'Dividir es repartir', 'Medir con la regla', 'Las horas y los minutos', 'Fracciones sencillas', 'Problemas de la vida', 'Reto final de 3.º']),
  4: make(4, ['Números hasta 100.000', 'Multiplicar por dos cifras', 'Dividir entre una cifra', 'Fracciones', 'Decimales y euros', 'Ángulos', 'Perímetro']),
  5: make(5, ['Números decimales', 'Operar con decimales', 'Fracciones equivalentes', 'Porcentajes', 'Superficie y área', 'Proporcionalidad', 'Gráficos y estadística']),
  6: make(6, ['Números negativos', 'Divisibilidad', 'Potencias y raíces', 'Fracciones y decimales', 'Volumen', 'Escalas y mapas', 'Media y moda']),
}
