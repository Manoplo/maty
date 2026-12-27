# Maty — Roadmap

Documento vivo y **primera fuente de verdad** del proyecto: qué es Maty, qué está decidido, qué falta y en qué orden se construye.

Última actualización: 2026-12-20

## Cómo usar este documento

- Si algo contradice a otro documento (`PRODUCT.md`, `DESIGN.md`), manda este. `DESIGN.md` sigue siendo la referencia visual y `CLAUDE.md` la de código.
- Nada se da por decidido hasta que aparece en [Decisiones](#11-decisiones).
- Ideas: `Propuesta` → `Validada` (pasa a una fase) o `Descartada` (se queda anotada, con el motivo).
- Preguntas: al responderlas se borran de la lista y se anotan como decisión.
- Al terminar una feature se marca su casilla y se añade una línea al [Historial](#14-historial).

---

## 1. Visión

Maty es una aplicación web para que niñas y niños de primaria aprendan y practiquen matemáticas. Nace para las hijas del autor y se publicará en internet para que la use quien quiera, empezando por compañeras y compañeros de su colegio.

**Éxito:** una niña o un niño abre la app, elige su curso, entiende un concepto con la animación, practica hasta dominarlo y quiere volver.

### Principios

1. Las matemáticas primero: las recompensas apoyan la práctica y no compiten con ella.
2. Explicar y luego practicar.
3. Se premia el esfuerzo y el progreso, no la velocidad. Sin cronómetros, rankings ni presión por rachas.
4. Equivocarse no penaliza.
5. Calmada pero viva: textos cortos, una acción principal por pantalla.
6. Los datos no salen del dispositivo.

### Requisitos transversales

- **PWA desde el principio:** instalable y usable sin conexión.
- Publicada en internet y abierta a cualquiera: sin cuentas, sin backend, sin analítica ni peticiones a terceros.
- Interfaz y contenido en español (es-ES), con textos adaptados a chica o chico.
- Escritorio y tablet, con uso táctil (controles de 48 px como mínimo).
- Lectura en voz alta de lo que dice Maty y de los enunciados, solo al tocar el altavoz y con las voces del dispositivo.
- Accesibilidad WCAG AA y respeto a `prefers-reduced-motion`.

### Orden de cursos

**3.º primero** (hija mayor) y **1.º después** (hija mediana, que lo empieza el curso que viene). **4.º** sigue a 1.º. El resto, más adelante.

---

## 2. Estado actual

Stack: Vite, React 19, TypeScript, React Compiler, oxlint, Vitest. Sin router ni librería de UI.

| Pieza | Estado | Notas |
| --- | --- | --- |
| Estilo "estanque pixel" con Maty ajolote | Hecho | Aceptado; descrito en `DESIGN.md` |
| Quién juega y perfil (nombre, chica o chico, curso, color) | Hecho | Se pregunta en cada acceso |
| Pestañas de curso y álbum de módulos | Hecho | 3.º y 4.º con sus 14 temas; 1.º con 7; el resto, de ejemplo |
| Motor de módulos (Mira, Prueba, Practica, Cromo) | Primera versión | En iteración |
| Módulo 1: Números hasta el 9.999 | Primera versión | Falta revisión del autor y probarlo con las niñas |
| Módulo 2: Sumas y restas | Primera versión | Falta revisión del autor |
| Módulo 3: Rectas y ángulos | Primera versión | Falta revisión del autor |
| Módulo 4: Las tablas de multiplicar | Primera versión | Falta revisión del autor |
| Módulo 5: Multiplicar números grandes | Primera versión | Falta revisión del autor |
| Módulo 6: Dividir es repartir | Primera versión | Falta revisión del autor |
| Módulo 7: Practicar la división | Primera versión | Falta revisión del autor |
| Módulo 8: Figuras planas | Primera versión | Falta revisión del autor |
| Módulo 9: Medir longitudes | Primera versión | Falta revisión del autor |
| Módulo 10: Capacidad y peso | Primera versión | Falta revisión del autor |
| Módulo 11: El reloj y el dinero | Primera versión | Falta revisión del autor |
| Módulo 12: Cuerpos geométricos | Revisada | |
| Módulo 13: Mitades y fracciones | Revisada | |
| Módulo 14: Gráficos y azar | Revisada | |
| Tabla pitagórica | Primera versión | Falta revisión del autor |
| Módulo 1 de 1.º: Los números hasta el 9 | Primera versión | Falta revisión del autor |
| Módulo 2 de 1.º: Sumar y restar hasta 9 | Primera versión | Falta revisión del autor |
| Módulos 3 a 7 de 1.º: Números hasta el 99, Sumas y restas hasta 99, Sumar igual y repartir, Medir y comparar, Delante, detrás, cerca y lejos | Primera versión | Falta revisión del autor |
| Módulos 1 a 14 de 4.º: Números de cinco cifras, Sumas y restas grandes, La multiplicación, Tablas y gráficos, La división, Fracciones, Décimas y centésimas, Euros y céntimos, Rectas, polígonos y circunferencia, La medida del tiempo, Medir longitudes, Capacidad y masa, Triángulos, cuadriláteros y áreas, Cuerpos geométricos | Primera versión | Falta revisión del autor |
| Resto de módulos de otros cursos | Maqueta | Diálogo con botón "Pegar cromo (prueba)" |
| Cuentas: suma y resta | Revisada | |
| Cuentas: multiplicación y división | Primera versión | Falta revisión del autor |
| Logros y recompensas | Primera versión | Falta revisión del autor |
| Ajustes y zona de mayores | Primera versión | Falta revisión del autor |
| Persistencia en `localStorage` (`maty:data`) | Hecho | Versionada, con migración y copia de datos dañados |
| PWA | Hecho | Falta probarla instalada; sin publicar |
| Tests | Iniciados | Sprites, datos, almacenamiento, nombres, recorrido de módulo, generadores de los módulos 1 a 14 de 3.º, 1 a 7 de 1.º y 1 a 14 de 4.º, de cuentas, de la tabla y logros |

### Deuda conocida

- [ ] `.impeccable/design.json` describe el estilo anterior.
- [ ] Revisar el nivel de algunas preguntas de multiplicar y dividir de 3.º (ver `review-levels.md`).

---

## 3. Estructura de la app

```
¿Quién va a jugar?   (nombre, chica o chico, color, curso)
└── Inicio
    ├── Cursos → Álbum del curso → Módulo (Mira → Prueba → Practica → Cromo)
    ├── Cuentas → Suma · Resta · Multiplicación · División
    ├── Tabla → práctica de cada tabla
    ├── Reto del día (más adelante)
    ├── Logros (copa de la cabecera) → Logros · Recompensas
    └── Mis ajustes (engranaje de la cabecera)
¿Quién va a jugar? → Zona de mayores
```

### Ajustes

| Dónde | Qué | Protección |
| --- | --- | --- |
| **Mis ajustes** | Tema de colores, sonido, forma de restar, nombre, chica o chico, curso y color | Ninguna |
| **Zona de mayores** | Reiniciar o borrar perfiles, guardar y recuperar la copia de seguridad, instalar la app, menos movimiento, privacidad y versión | Una multiplicación de dos cifras por dos cifras en cada visita |

- Recuperar una copia sustituye todo lo guardado, tras confirmar. Una copia dañada o de una versión posterior no se importa.
- Reiniciar el progreso conserva el perfil y sus preferencias.
- «Menos movimiento» vale para todo el dispositivo.

### Temas

Cada perfil elige el suyo; cambia el fondo y sus dibujos, la barra, los botones y los cromos. «¿Quién va a jugar?» usa siempre invierno.

| Tema | Dibujos | Se consigue |
| --- | --- | --- |
| Invierno (predeterminado) | Copos | Siempre |
| Primavera · Verano · Otoño | Hojas verdes · soles · hojas secas | Siempre |
| Tesoro | Monedas | Logro secreto de sumas |
| Galaxia | Estrellas | Logro secreto de restas |
| Volcán | Ascuas | Logro secreto de multiplicaciones |
| Fantasmas | Fantasmas | Logro secreto de divisiones |

Un tema nuevo se añade en `src/data/themes.ts`; los tests comprueban su contraste.

| Cromo de módulo | Cromo de logro |
| --- | --- |
| Se gana al dominar un módulo | Se gana al acumular práctica |
| Número finito por curso | Varios niveles por categoría |

---

## 4. Experiencia de un módulo

Una sesión completa dura entre 10 y 15 minutos y se puede dejar a medias.

| Fase | Qué pasa | Cómo se supera |
| --- | --- | --- |
| **1. Mira** | Animación de 4 a 7 pasos con contador. Maty cuenta cada paso en una o dos frases. Siguiente, atrás y repetir | Llegar al último paso |
| **2. Prueba** | 2 ejercicios guiados, sobre la misma escena, con pistas | Resolverlos, sin límite de intentos |
| **3. Practica** | Serie de 10 ejercicios generados, con dos intentos cada uno | 8 aciertos |
| **4. Cromo** | El cromo se pega en el álbum y Maty lo celebra | — |

Reglas generales:

- Al fallar, Maty señala **dónde** está el error y deja reintentar. Al segundo fallo muestra la solución paso a paso.
- Si no se llega al criterio, se repite con ejercicios nuevos. No se pierde nada.
- "Mira" se puede volver a ver en cualquier momento, también desde la práctica.
- Un módulo superado se puede repasar; el cromo no se quita.
- **Autoguardado:** se guarda cada paso de "Mira" y cada ejercicio resuelto (acertado o con la solución vista). Al volver se sigue donde se dejó, con la misma serie.
- Los intentos gastados en un ejercicio sin resolver no se guardan.
- En "Prueba" no hay límite de intentos.
- Con el cromo ya ganado se puede saltar directamente a practicar.
- El álbum sugiere el siguiente módulo, pero se puede abrir cualquiera.
- Sonidos suaves al acertar y al pegar el cromo, con botón para silenciar.

### Animaciones de "Mira"

- Cada paso es una **escena** y una o dos frases de Maty. La niña o el niño marca el ritmo: Atrás, Repetir, Siguiente.
- La escena se anima sola al entrar y termina en una imagen fija que resume la idea, en pocos segundos.
- Cinco movimientos comunes (`beats.css`): **aparecer**, **caer en su sitio**, **viajar**, **resaltar** y **trazar**. Cada elemento indica en qué segundo entra.
- Una idea por paso. Con movimiento reducido se muestra directamente el final.

### Maty y los sonidos

| Momento | Maty | Sonido |
| --- | --- | --- |
| Mira | Narra cada paso | Ninguno |
| Prueba | Da la pista desde el principio | Ninguno |
| Mientras se resuelve | No interviene | Ninguno |
| Acierto | Felicita, contenta | Dos notas que suben |
| Fallo | Señala dónde está el error | Dos notas suaves que bajan |
| Segundo fallo | Explica la solución paso a paso | El de fallo |
| Al volver a un ejercicio | "Seguimos donde lo dejaste" | Ninguno |
| Serie superada | Entrega el cromo | Fanfarria corta |
| Pegar el cromo | Ninguno | Tres notas |
| Serie sin superar | Anima a repetir | Ninguno |

Los sonidos se generan en el navegador y se silencian por perfil. Las frases comunes están en `src/data/maty-lines.ts`.

### Lectura en voz alta

- Un botón de altavoz junto al bocadillo de Maty y junto al enunciado. Solo lee al tocarlo.
- Del enunciado se leen la pregunta y, si los hay, el problema, la cuenta o el número en letras. No se leen las opciones ni las cuentas en vertical.
- Usa una voz en español instalada en el dispositivo, de España si la hay. Sin ella, o con el sonido quitado, el botón no aparece.
- Los signos y las unidades se dicen con palabras (`src/lib/speech-text.ts`, con tests).

### Cómo se construye un módulo

| Común | Propio de cada módulo |
| --- | --- |
| Recorrido, intentos y criterio (`module-session.ts`) | Generador, corrección, pistas y soluciones (`src/data/`, con tests) |
| "Mira", ejercicios, resumen y cromo (`src/features/`) | Textos y escenas de "Mira" |
| Autoguardado, Maty y sonidos | La forma de responder cada ejercicio |

Un módulo nuevo cumple el contrato `ModuleContent` y se apunta en `module-registry.ts`. El motor no sabe qué forma tiene un ejercicio.

Piezas visuales disponibles: bloques de base diez, tabla de posiciones, recta numérica, teclado numérico y opciones para tocar. Referencia de la explicación: [aprenderust.dev](https://aprenderust.dev/variables-y-mutabilidad).

### Módulo 1: Números hasta el 9.999

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Diez unidades, decenas y centenas se agrupan |
| 2 | 3.425 en la tabla de posiciones |
| 3 | Descomposición y lectura |
| 4 | Anterior y posterior en la recta |
| 5 | Par e impar haciendo parejas |
| 6 | Comparar cifra a cifra |
| 7 | Redondear a la centena |

- **Prueba:** construir 2.314 y comparar 4.532 con 4.523.
- **Practica:** construir, escribir desde la lectura, componer, valor de una cifra, anterior o posterior, par o impar, comparar, ordenar y redondear; uno de cada y uno extra.

### Módulo 2: Sumas y restas

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | 7 + 5 unidades se cambian por 1 decena y 2 unidades |
| 2 | 247 + 185 en vertical, columna a columna |
| 3 | 532 − 178 con el método del colegio, y "Verlo de otra forma" |
| 4 | Prueba de la resta |
| 5 | Estimar redondeando a la centena |
| 6 | Cálculo mental: sumar 9 |
| 7 | Resolver un problema: datos, operación y respuesta |

- **Prueba:** 348 + 276 y 532 − 178 en vertical.
- **Practica:** dos sumas y dos restas con llevadas, prueba de la resta, estimación, dos de cálculo mental y dos problemas.
- La resta en vertical usa el método del perfil, que se puede cambiar en la propia práctica.

### Módulo 3: Rectas y ángulos

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Líneas recta, curva y poligonal |
| 2 | Recta, semirrecta y segmento |
| 3 | Paralelas, secantes y perpendiculares |
| 4 | Lados, vértice y ángulo |
| 5 | Recto, agudo, obtuso y llano |
| 6 | Posición en una cuadrícula (columna y fila) |
| 7 | Eje de simetría |

- **Prueba:** reconocer un ángulo y completar una figura simétrica.
- **Practica:** una de recta, semirrecta o segmento; una de tipo de línea; dos de posiciones entre rectas; dos de ángulos; leer y tocar una casilla; elegir la figura simétrica y completar otra.

### Módulo 4: Las tablas de multiplicar

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Suma repetida: 4 + 4 + 4 es 3 × 4 |
| 2 | Cuadrícula de 4 filas de 6 |
| 3 | 3 × 5 y 5 × 3: el orden no cambia el resultado |
| 4 | La tabla del 5 a saltos |
| 5 | Por 1 y por 10 |
| 6 | Doble y triple |
| 7 | La tabla pitagórica |

- **Prueba:** contar una cuadrícula de 3 × 4 y el doble de 14.
- **Practica:** una cuadrícula, una suma repetida, cuatro productos, un hueco, un doble, un triple y un problema.
- Los productos, huecos, cuadrículas y problemas acertados en "Practica" suman a la tabla pitagórica.

### Módulo 5: Multiplicar números grandes

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Por 10, 100 y 1.000 |
| 2 | La cuadrícula de 6 × 14 se parte en 6 × 10 y 6 × 4 |
| 3 | 247 × 3 en vertical |
| 4 | 23 × 14 con sus dos filas |
| 5 | Propiedades: cambiar el orden y agrupar |
| 6 | Un problema de grupos iguales |

- **Prueba:** 132 × 4 en vertical y 45 × 10.
- **Practica:** tres multiplicaciones por una cifra, dos por dos cifras, dos por 10, 100 o 1.000, dos de propiedades (una es la distributiva) y un problema.

### Módulo 6: Dividir es repartir

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | 12 se reparten de uno en uno en 3 platos |
| 2 | Escribirlo: 12 : 3 = 4 |
| 3 | Dividendo, divisor y cociente |
| 4 | Hacer grupos: 15 en grupos de 5 |
| 5 | Relación con la multiplicación |

- **Prueba:** repartir 12 entre 3 y calcular 20 : 4 con la tabla.
- **Practica:** tres repartos tocando los platos, dos problemas de reparto, uno de grupos, dos de términos, la relación con la multiplicación y elegir la división de un reparto. Todas exactas.

### Módulo 7: Practicar la división

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Reparto con resto: 14 entre 4 |
| 2 | Exacta y entera |
| 3 | Las partes de la caja |
| 4 | 47 : 5 en caja |
| 5 | 95 : 4, bajando la cifra |
| 6 | La prueba |
| 7 | La mitad |

- **Prueba:** 38 : 5 en caja y la mitad de 46.
- **Practica:** cinco divisiones en caja (dos exactas y tres con resto), reconocer la exacta, la prueba, hallar el dividendo, una mitad y un problema que pide el cociente o el resto.

### Módulo 8: Figuras planas

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Polígono y no polígono: cerrado y con lados rectos |
| 2 | Triángulo, cuadrilátero, pentágono y hexágono |
| 3 | Lados y vértices |
| 4 | Cuadrado y rectángulo |
| 5 | Perímetro de un rectángulo de 5 × 3, lado a lado |
| 6 | Área de un rectángulo de 4 × 3, cuadrado a cuadrado |

- **Prueba:** perímetro de un rectángulo de 4 × 2 y área de una figura en L.
- **Practica:** dos nombres de polígono, uno de polígono o no, uno de vértices, cuadrado o rectángulo, dos perímetros en cuadrícula, un área de rectángulo, un área de figura en L y un perímetro sumando los lados en centímetros.
- Al ver la solución de un perímetro o de un área, la figura marca el borde o numera los cuadrados.

### Módulo 9: Medir longitudes

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Medir un lápiz de 7 cm con la regla, desde el cero |
| 2 | Milímetros: un centímetro son 10 mm |
| 3 | Un metro son 10 trozos de 10 cm |
| 4 | Un kilómetro son 10 trozos de 100 m |
| 5 | La escalera km, m, cm, mm: multiplicar o dividir |
| 6 | Qué unidad elegir, con un ejemplo de cada una |
| 7 | Comparar 2 m con 150 cm, pasando a la misma unidad |

- **Prueba:** medir un objeto de 9 cm y pasar 4 m a centímetros.
- **Practica:** dos medidas con regla, dos de elegir la unidad, dos cambios a una unidad menor, uno a una mayor, comparar metros con centímetros, metros y centímetros juntos y un problema.
- Solo hay cambios entre unidades vecinas (km-m, m-cm, cm-mm) y las respuestas caben en el teclado de cuatro cifras.

### Módulo 10: Capacidad y peso

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Una jarra se llena hasta 1 litro |
| 2 | Un litro son 10 trozos de 100 ml |
| 3 | Balanza en equilibrio: 1 kg y 1.000 g |
| 4 | Multiplicar o dividir por 1.000: l-ml y kg-g |
| 5 | Qué unidad elegir, con un ejemplo de cada una |
| 6 | Balanza que se inclina hacia 2 kg frente a 1.500 g |

- **Prueba:** leer una jarra a 700 ml y pasar 3 kg a gramos.
- **Practica:** dos jarras graduadas (una rayita cada 100 ml), dos de elegir la unidad, dos cambios a una unidad menor, uno a una mayor, comparar, litros o kilos con su unidad pequeña juntos y un problema.
- Solo hay cambios entre l-ml y kg-g; las respuestas caben en el teclado de cuatro cifras.

### Módulo 11: El reloj y el dinero

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | El reloj: aguja corta (horas) y larga (minutos), las 3 en punto |
| 2 | En punto y media: las ocho y las ocho y media |
| 3 | Y cuarto y menos cuarto: las cuatro y cuarto, las cinco menos cuarto |
| 4 | De cinco en cinco: 2:35 es 7 × 5 minutos |
| 5 | Hora, día, semana y año |
| 6 | Monedas de céntimos, monedas y billetes de euro; 1 € = 100 c |
| 7 | La vuelta contando hacia arriba, de 7 € a 10 € |

- **Prueba:** leer las 6:45 en el reloj y la vuelta de pagar 13 € con 20 €.
- **Practica:** tres relojes (en punto o y media, y cuarto o menos cuarto, de cinco en cinco), decir la hora con palabras, un cambio de unidad de tiempo, sumar monedas de céntimos, sumar billetes y monedas de euro, dos vueltas (en euros y en céntimos) y una compra de varios cuadernos.
- Las horas se leen eligiendo entre cuatro (la correcta y tres que se confunden, como las agujas cambiadas). No hay decimales: el dinero va en euros enteros o en céntimos (D-28).

### Módulo 12: Cuerpos geométricos

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Cubo, pirámide y esfera: cuerpos con largo, ancho y alto |
| 2 | Caras, aristas y vértices en un cubo |
| 3 | Prismas, con sus bases marcadas |
| 4 | Pirámides, con su base marcada |
| 5 | Cuerpos redondos: cilindro, cono y esfera |
| 6 | El desarrollo del cubo se pliega |

- **Prueba:** contar las caras de un cubo y reconocer una pirámide cuadrangular.
- **Practica:** nombrar un poliedro y un cuerpo redondo, distinguir entre ambos, prisma o pirámide, contar caras, vértices y aristas, la forma de la base, un objeto cotidiano y un desarrollo.
- Los poliedros se dibujan a partir de sus vértices, con las aristas de detrás a rayitas.

### Módulo 13: Mitades y fracciones

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Mitades: dos trozos iguales, frente a dos distintos |
| 2 | Un medio, un tercio, un cuarto y un quinto |
| 3 | Número de abajo y de arriba en tres cuartos |
| 4 | Cuatro cuartos son la pizza entera |
| 5 | Un medio es mayor que un cuarto |
| 6 | Un tercio y dos tercios de 12, repartiendo en platos |
| 7 | La cuenta de cabeza: 2/3 de 9 es 9 : 3 = 3 y 3 × 2 = 6 |

- **Prueba:** leer tres cuartos en la pizza y hallar un tercio de 12.
- **Practica:** leer una pizza, pintarla tocando los trozos, decir lo que falta, una fracción en palabras, dos comparaciones, tres fracciones de una cantidad y un problema.
- Solo medios, tercios, cuartos y quintos. Al agotar los intentos, las cantidades muestran el reparto.

### Módulo 14: Gráficos y azar

| Paso de "Mira" | Escena |
| --- | --- |
| 1 | Una encuesta de frutas en una tabla |
| 2 | La misma idea en un pictograma, donde cada dibujo vale 2 |
| 3 | Las barras crecen |
| 4 | Cuántos votos más: leer dos barras y restar |
| 5 | Tres bolsas: seguro, posible e imposible |
| 6 | Más probable: 5 bolas rojas y 2 azules |

- **Prueba:** leer una barra y reconocer un suceso seguro.
- **Practica:** leer una tabla, un pictograma (cada dibujo vale 2, 5 o 10) y una barra, cuál tiene más o menos, cuántos más, un total, dos bolsas, el color más probable y una frase cotidiana.
- Las barras llegan hasta 10, con una raya por voto. Las bolas llevan la inicial del color además del color.

---

## 5. Módulos de 3.º

Destilados de dos programaciones. La [primera](https://www.doctorazua.es/sites/default/files/programacion-didactica/programacion_3o_mates_definitiva.pdf) (A) aporta las 12 unidades y su orden; la [segunda](https://site.educa.madrid.org/cp.penalta.buitrago//wp-content/uploads/cp.penalta.buitrago/2023/11/Programacion-3o-Matematicas-2023_24.pdf) (B, Madrid) completa contenidos. Los módulos 13 y 14 son una propuesta propia: reúnen contenidos que A reparte entre varias unidades.

| N.º | Módulo | Contenidos | Mira (escena) | Practica |
| --- | --- | --- | --- | --- |
| 1 | Números hasta el 9.999 | Valor posicional, lectura y escritura, descomposición, comparar, anterior y posterior, par o impar, redondeo | Bloques y recta numérica | Construir, ordenar, comparar |
| 2 | Sumas y restas | Con llevadas, prueba de la resta, estimación, cálculo mental | Cuenta en vertical con bloques | Cuentas y problemas |
| 3 | Rectas y ángulos | Tipos de líneas, paralelas y secantes, ángulos, posición en el plano, simetría | Dibujo que se traza | Identificar y completar |
| 4 | Las tablas de multiplicar | Suma repetida, cuadrícula, tablas, doble y triple | Filas y columnas de objetos | Tablas, enlazada con la tabla pitagórica |
| 5 | Multiplicar números grandes | Por una y dos cifras, por 10, 100 y 1.000, propiedades | Cuadrícula que se parte | Cuentas en vertical |
| 6 | Dividir es repartir | Reparto, términos, relación con la multiplicación | Repartir objetos uno a uno | Repartos con objetos |
| 7 | Practicar la división | Exacta y entera, prueba, mitad | Reparto con resto | Divisiones de una cifra |
| 8 | Figuras planas | Polígonos y elementos, perímetro, área en cuadrados | Figuras sobre cuadrícula | Clasificar y medir |
| 9 | Medir longitudes | km, m, cm, mm; estimar, comparar, convertir | Regla animada | Medir y convertir |
| 10 | Capacidad y peso | kg, g, l, ml; estimar y comparar | Balanza y jarras | Comparar y convertir |
| 11 | El reloj y el dinero | Horas y minutos, calendario, monedas, billetes y vueltas | Reloj y tienda | Leer la hora, pagar |
| 12 | Cuerpos geométricos | Prismas, pirámides y cuerpos redondos | Desarrollo que se pliega | Identificar |
| 13 | Mitades y fracciones | Mitad, tercio, cuarto y quinto | Reparto de una pizza | Representar y calcular |
| 14 | Gráficos y azar | Tablas, pictogramas, barras; seguro, posible, imposible | Barras que crecen | Leer gráficos |

Aparecen en B y quedan sin módulo propio por ahora: números romanos, ordinales, decimales sencillos, números hasta las decenas de millar, calculadora.

La resolución de problemas es transversal: cada módulo incluye alguno.

### Resta con llevadas: dos métodos

- **Sumar al sustraendo** (el que se usa en el colegio): la llevada se suma a la cifra de abajo. Es el predeterminado.
- **Quitar al minuendo** (desagrupar): se "rompe" una decena de arriba.

La lección enseña primero el predeterminado y ofrece "Verlo de otra forma". Cada perfil guarda su método preferido para las cuentas.

### División

Todavía no se ha dado en clase. Se explica de la forma más sencilla: repartir objetos uno a uno, contar lo que toca a cada uno y lo que sobra, y escribirlo como `12 : 3 = 4`. La cuenta se escribe en la caja habitual: el divisor encerrado por una raya a la izquierda y otra debajo, y el cociente bajo ella.

### 1.º

Sigue el currículo de la Comunidad de Madrid (Decreto 89/2014, modificado por el 17/2018), tomado de la [programación de 1.º](https://site.educa.madrid.org/cp.sanjuanbautista.madrid//wp-content/uploads/cp.sanjuanbautista.madrid/2021/12/1o-MATEMATICAS-21-22.pdf). La programación da los contenidos del curso entero y solo los títulos de sus 12 unidades, así que el reparto en módulos es propuesta propia. Los módulos 8 en adelante siguen siendo de ejemplo.

| N.º | Módulo | Contenidos del currículo | Mira | Practica |
| --- | --- | --- | --- | --- |
| 1 | Los números hasta el 9 | Recuento, grafía y nombre, anterior y posterior, mayor, menor e igual, orden, ordinales hasta décimo | Contar peces, cifras y nombres, recta, comparar, escalera, fila | Contar, elegir grupo, leer el nombre, anterior o posterior, mayor o menor, dónde hay más, ordenar y puestos |
| 2 | Sumar y restar hasta 9 | Adición y sustracción, propiedad conmutativa de la suma, series, problemas de una sola operación | Juntar, quitar, signos, cambiar el orden, recta, problema | Con dibujos, en cifras, conmutativa, serie y dos problemas |
| 3 | Los números hasta el 99 | Unidad y decena, valor posicional, descomposición aditiva, anterior y posterior, orden, pares e impares, contar de diez en diez | Cubos que forman una barra, 34 en decenas y unidades, recta de diez en diez, anterior y posterior, comparar decenas, parejas | Construir con barras, leer barras, cifra de cada posición, componer y descomponer, nombre del número, anterior o posterior, mayor o menor, de diez en diez, par o impar, ordenar (diez de los once tipos) |
| 4 | Sumas y restas hasta 99 | Algoritmos de suma y resta, propiedad conmutativa, cálculo mental, problemas de una sola orden | Barras y cubos, cuenta en vertical, llevada, resta, desagrupar una decena, sumar decenas de cabeza, problema | Cuatro cuentas en vertical (con y sin llevadas), dos de cabeza, completar la decena, conmutativa y dos problemas |
| 5 | Sumar igual y repartir | Multiplicación como suma de sumandos iguales y viceversa, propiedad conmutativa, inicio de las tablas del 2, 5 y 10, lenguaje del reparto | Grupos iguales, de la suma a la multiplicación, filas y columnas, tabla del 2, del 5 y del 10, repartir, hacer grupos | Total de grupos, suma a multiplicación, productos, cuadrícula, conmutativa, seguir una tabla, repartir en platos y dos problemas |
| 6 | Medir y comparar | Grande, mediano y pequeño; largo y corto; ancho y estrecho; entero y mitad; medidas con unidades no convencionales; capacidad por trasvases; peso | Peces de tres tamaños, cintas y rectángulos, entero y mitad, cinta sobre cubos, vasos en una jarra, balanza | Un ejercicio de cada tipo: tamaño, cinta, ancho, mitad, entero o mitad, medir en cubos, comparar palmos, vaso con más agua, vasos en la jarra y qué pesa más |
| 7 | Delante, detrás, cerca y lejos | Delante y detrás, encima y debajo, cerca y lejos, izquierda y derecha, interior, exterior y frontera, recorridos | Encima y debajo, delante y detrás, izquierda y derecha, cerca y lejos, círculo, camino en cuadrícula | Encima o debajo, a un lado, delante o detrás, lo más cercano o lejano, dentro o fuera, dónde está, seguir un camino y hacia dónde ir |

Se responde tocando (cifras del 0 al 9, sin teclado ni «Comprobar», salvo al ordenar) y los enunciados son cortos y se pueden escuchar.

### 4.º

Sigue la [programación de 4.º del CEIP Salvador de Madariaga](https://site.educa.madrid.org/cp.salvadordemadariaga.daganzo//wp-content/uploads/cp.salvadordemadariaga.daganzo/2021/04/Matem%C3%A1ticas-4%C2%BA.pdf) (Madrid, curso 2020/21), que reparte el curso en 12 unidades. Cada una es un módulo, salvo la 7 (decimales y dinero) y la 12 (figuras y cuerpos), que se parten en dos. De las competencias, la evaluación y los anexos de la programación no se usa nada: solo los contenidos de cada unidad.

| N.º | Módulo | Unidad | Mira | Practica |
| --- | --- | --- | --- | --- |
| 1 | Números de cinco cifras | 1 | Diez millares forman una decena de millar, 34.526 en la tabla de posiciones, sumandos y lectura, anterior y posterior, comparar, redondear al millar, ordinales hasta el trigésimo | Construir, leer, descomponer, valor de una cifra, anterior o posterior, comparar, ordenar, redondear y un ordinal |
| 2 | Sumas y restas grandes | 2 | Suma y resta en vertical de cinco cifras (con los dos métodos), prueba, paréntesis y propiedades, estimar al millar, cálculo mental, problema de dos operaciones | Cuatro cuentas, prueba, estimación, paréntesis, una de cabeza y dos problemas |
| 3 | La multiplicación | 3 | Factores y producto, por una cifra, por dos, por 10, 100 y 1.000, propiedades, problema | Cuatro cuentas (dos por una cifra y dos por dos), por 10, 100 o 1.000, términos, propiedad, distributiva con hueco, una tabla (suma a la tabla pitagórica) y un problema |
| 4 | Tablas y gráficos | 4 | Recuento y frecuencia, datos cualitativos y cuantitativos, pictograma, barras hasta 20, cuántos más, tabla de doble entrada | Recuento, total, barra, diferencia, pictograma, doble entrada (leer y sumar), tipo de dato y registro de temperaturas |
| 5 | La división | 5 | Términos y división exacta, relación con la multiplicación, entre una cifra, entre dos, ceros en el cociente, entre 10, 100 y 1.000, prueba | Cuatro divisiones en caja (dos entre dos cifras y una con ceros), la inversa, términos, exacta, prueba, entre 10, 100 o 1.000 y un problema |
| 6 | Fracciones | 6 | Numerador y denominador, leer, comparar, la unidad, propias e impropias, número mixto | Leer, pintar, términos, palabras, dos comparaciones, la unidad, propia o impropia, mixto y una parte de una cantidad |
| 7 | Décimas y centésimas | 7 | Cuadrícula de 100, lectura con tabla, fracción y decimal, recta numérica, comparar, redondear, sumar | Cuadrícula, fracción a decimal y al revés, en palabras, cifra de cada posición, recta, comparar, ordenar, redondear y sumar o restar con coma |
| 8 | Euros y céntimos | 7 | 1 € = 100 c, leer precios, monedas y billetes, contar dinero, comprar, la vuelta | Céntimos a euros y al revés, leer un precio, total de piezas, vuelta, dos compras, pagar justo, comparar precios y fracción de euro |
| 9 | Rectas, polígonos y circunferencia | 8 | Paralelas, secantes y perpendiculares, transportador, polígonos regulares, circunferencia y círculo, radio y diámetro, cuerda, arco, tangente y sector | Un ejercicio de cada tipo: línea, rectas, ángulo, medir con transportador, regular, nombre, lados, parte de la circunferencia, circunferencia o círculo y radio o diámetro |
| 10 | La medida del tiempo | 9 | Reloj de agujas y digital, a. m. y p. m., equivalencias, forma compleja, intervalos, calendario y bisiestos, lustro a milenio y siglos | Leer el reloj, 12 y 24 horas, cambiar de unidad, horas y minutos a minutos y al revés, duración, bisiesto, días de un mes, unidad larga y siglo |
| 11 | Medir longitudes | 10 | Km, hm, dam, m, dm, cm y mm, cambiar de unidad, forma compleja, sumar y restar, elegir la unidad, comparar | Nombre, equivalencia, a menor y a mayor, compleja a simple y al revés, suma o resta, unidad, comparar y problema |
| 12 | Capacidad y masa | 11 | Las dos escaleras de unidades, 1 l y 1 kg, cambiar de unidad, forma compleja, elegir la unidad, sumar y comparar | Lo mismo que en longitudes, cinco ejercicios de capacidad y cinco de masa |
| 13 | Triángulos, cuadriláteros y áreas | 12 | Triángulos por lados y por ángulos, cuadriláteros, área en cuadrados, rectángulo, triángulo, rombo y trapecio | Clasificar, nombrar, contar cuadrados, comparar áreas y calcular cuatro áreas con fórmula |
| 14 | Cuerpos geométricos | 12 | Caras, aristas y vértices, prismas, pirámides, cuerpos redondos, polígonos de las caras, contar sin dibujo, desarrollo | Nombre, contar, contar sin dibujo, caras laterales, bases, prisma o pirámide, descripción, desarrollo, objeto y caras laterales de una base |

- Los decimales se guardan en centésimas (3,45 es 345), y el dinero, en céntimos: no hay números con coma flotante (D-42).
- Las respuestas con coma usan un teclado con coma; el resto, el teclado de siempre con hasta cinco cifras.
- La calculadora de la unidad 2 no tiene módulo; el uso de regla, escuadra y compás de la unidad 8 queda para la clase.

---

## 6. Cuentas (práctica procedural)

Práctica pura, fuera de los módulos: sin explicación previa, sin nota mínima y sin cromo. Se entra desde **Cuentas**, en la barra superior. Los generadores y la pizarra en vertical podrán reutilizarse en los módulos 2, 4, 5 y 7.

| Nivel | Suma y resta | Multiplicación | División |
| --- | --- | --- | --- |
| 1 | Hasta 20 | — | — |
| 2 | Dos cifras sin llevadas | Tablas del 2, 5 y 10 | — |
| 3 | Dos a cuatro cifras con llevadas | Todas las tablas y por una cifra | Repartos exactos (de las tablas) |
| 4 | Números grandes (hasta 999.999) | Por dos cifras | Entre una cifra (hasta 999), con resto |

Los niveles con decimales y enteros quedan para más adelante.

- Todos los niveles están abiertos; se marca el del curso.
- Series de 10 con resumen al final. Se guarda cada cuenta resuelta y se puede seguir la serie a medias (una por operación).
- Se acumulan intentos y aciertos por operación, para los logros.
- Suma, resta y multiplicación en vertical, cifra a cifra de derecha a izquierda, con casillas opcionales para las llevadas (no se corrigen).
- Se corrige al terminar la cuenta. Primer fallo: se señalan las columnas mal. Segundo: se muestra la solución con sus llevadas y explicada columna a columna, junto a lo que se había escrito.
- Resta: cada perfil elige método (sumar abajo, por defecto, o pedir prestado) y puede cambiarlo en la propia cuenta.
- Multiplicación por dos cifras: dos filas intermedias para trabajar, que no se corrigen ni llevan casillas de llevadas.
- División en caja: se escriben el cociente y el resto (0 si es exacta). La resta no se pide; Maty la explica paso a paso al fallar dos veces.
- Si en el colegio escriben las restas dentro de la caja, se añadirán como opción.
- Teclado en pantalla y físico (cifras, borrar, flechas e Intro).

Reglas de los generadores (con tests): restas siempre con resultado positivo, respeto a rangos y llevadas, sin cuentas repetidas en una serie; para la división, divisor distinto de cero y resto menor que el divisor.

### Tabla pitagórica

Tabla del 1 al 10, táctil, en la pestaña **Tabla**. Al tocar una casilla se ve la multiplicación como cuadrícula y se puede practicar cualquiera de sus dos tablas: sus diez resultados, desordenados.

- Un resultado se **domina** con dos aciertos (valen al segundo intento). Con uno queda a medias. Fallar no quita nada.
- `3 × 7` y `7 × 3` son el mismo resultado: se colorean a la vez.
- Se guarda cada resultado; la serie a medias no se guarda.
- También suman los aciertos de las multiplicaciones de las tablas en Cuentas y en el módulo 4.
- Cada tabla completa dará un logro cuando existan los logros.

---

## 7. Logros

Se entra desde la **copa** de la cabecera, junto al perfil. Dos pestañas: **Logros** (a color los conseguidos, sin color los pendientes y cuánto falta) y **Recompensas** (con candado y su logro las que faltan).

| Grupo | Logros | Recompensas |
| --- | --- | --- |
| Módulos | 1 módulo · 5 módulos · un curso entero | Maty como foto de perfil · Maty amarillo · gafas de sol |
| Tabla pitagórica | 1 tabla · 5 tablas · la tabla entera | Gafas redondas · Maty chocolate · corona |
| Cada operación de Cuentas (×4) | 1 · 5 · 10 · 20 · 50 · 100 · 500 (secreto) aciertos | Fondo · adorno de cuello · color · adorno · fondo · adorno · color especial y tema |

- Solo cuentan los módulos con lección; los 5 se pueden sumar entre cursos. Los módulos de ejemplo no dan logros.
- Cuenta cada cuenta acertada, aunque sea al segundo intento.
- Cada logro entrega una recompensa distinta; los secretos, además, un tema. El texto usa reina o rey según el perfil.
- Cada perfil tiene **un Maty**: el color y los complementos elegidos (gafas, cabeza y cuello) se ven en toda la app y en su foto. Los fondos solo en la foto.
- Un logro nuevo aparece en mitad de la pantalla, con confeti y sonido, hasta que se cierra. Desde ahí se puede poner la recompensa. Durante un módulo espera a la vuelta al álbum.
- Lo practicado antes de existir los logros cuenta: se entregan al entrar y, si son más de tres, se celebran juntos.
- Las definiciones están en `src/data/achievements.ts` y `src/data/rewards.ts`.

Quedan para otra iteración: constancia (días practicados en total, sin reiniciarse) y superación (acertar algo que antes fallabas).

---

## 8. Maty y el estilo visual

Maty es un **ajolote** en pixel art. Acompaña las explicaciones, anima tras los errores y celebra los logros, sin interrumpir mientras se resuelve un ejercicio.

### Estilo

El estilo pixel es el único (detalle en `DESIGN.md`). El píxel está en el dibujo; las animaciones son suaves, nunca a saltos.

---

## 9. PWA

- [x] Manifiesto, iconos de Maty (`pnpm icons` los regenera desde el sprite) e instalación en tablet y ordenador.
- [x] Todos los recursos en caché para usarla sin conexión.
- [x] Aviso cuando hay versión nueva; se actualiza solo si se acepta.
- [x] Petición de almacenamiento persistente, solo con la app instalada.
- [x] Invitación a instalarla, en la zona de mayores.
- [x] Aviso al abrir "¿Quién va a jugar?" en navegadores que dejan instalar con un botón: instalar, no ahora o no volver a preguntar (la última se guarda en el navegador).

La instalación y el modo sin conexión necesitan HTTPS o `localhost`: en otros dispositivos se podrán probar cuando esté publicada.

---

## 10. Datos

- Todo en `localStorage` (clave `maty:data`), en un JSON con número de versión. La primera versión (`maty:v1`) se migra y no se borra.
- Al entrar se pregunta quién juega, mostrando los perfiles para tocar el suyo o crear uno. No se recuerda el último.
- El nombre identifica al perfil, sin duplicados (ignorando mayúsculas, tildes y espacios; la ñ cuenta). Se mantiene un identificador interno.
- Basta el nombre o un apodo; no se pide ningún otro dato personal.
- Datos dañados: se guarda una copia (`maty:backup-N`), se rescata lo legible y se avisa. Si no se puede copiar, no se escribe.
- Datos de una versión posterior: no se tocan y se pide actualizar.

Versión 8:

```json
{
  "version": 8,
  "settings": { "calm": false },
  "profiles": [
    {
      "id": "…",
      "name": "…",
      "gender": "girl",
      "color": "#5B3FD9",
      "course": 3,
      "sound": true,
      "subtraction": "add-to-subtrahend",
      "arithmetic": {
        "sum": { "attempted": 14, "correct": 12, "session": { "level": 3, "seed": 1, "results": [true] } }
      },
      "facts": { "3x7": 2, "6x8": 1 },
      "achievements": { "sum-1": { "unlockedAt": "…", "seen": true } },
      "look": { "photo": true, "color": "color-yellow", "face": null, "head": null, "neck": null, "background": null },
      "modules": {
        "c3-numeros": {
          "completed": true,
          "completedAt": "…",
          "bestScore": 9,
          "session": { "stage": "practice", "step": 6, "seed": 1, "results": [true, false] }
        }
      }
    }
  ]
}
```

Cada función añadirá sus campos cuando se construya, subiendo la versión: por ejemplo, los días practicados.

**Riesgos:** cada dispositivo guarda su progreso, borrar datos del navegador lo elimina y Safari puede borrarlo en webs no instaladas y poco visitadas. La PWA lo mitiga; exportar e importar lo resuelve.

---

## 11. Decisiones

| ID | Fecha | Decisión |
| --- | --- | --- |
| D-01 | 2026-11-29 | App de matemáticas para primaria, organizada por cursos españoles |
| D-02 | 2026-11-29 | Cursos divididos en módulos con animaciones; cada módulo completado es un cromo |
| D-03 | 2026-11-29 | Práctica procedural de suma, resta, multiplicación y división |
| D-04 | 2026-11-29 | Logros en forma de álbum de cromos |
| D-05 | 2026-11-29 | Datos solo en local, diferenciados por nombre |
| D-06 | 2026-11-29 | Exportar e importar el JSON, en el futuro |
| D-07 | 2026-11-29 | Chatbot con IA fuera del MVP |
| D-08 | 2026-11-29 | Primero 3.º, después 1.º |
| D-09 | 2026-11-29 | Resta con llevadas sumando al sustraendo, enseñando también el otro método |
| D-10 | 2026-11-29 | División explicada de la forma más sencilla; se contrastará cuando llegue en clase |
| D-11 | 2026-11-29 | Publicada en internet, abierta a cualquiera |
| D-12 | 2026-11-29 | PWA desde el principio |
| D-13 | 2026-11-29 | Para chicas y chicos: el perfil lo pregunta |
| D-14 | 2026-11-29 | Maty es un ajolote |
| D-15 | 2026-11-29 | Estilo pixel como único estilo |
| D-16 | 2026-11-29 | Animaciones suaves, sin movimiento a saltos de videojuego antiguo |
| D-17 | 2026-11-29 | Los 14 temas de 3.º quedan aprobados |
| D-18 | 2026-11-29 | Un módulo se supera con 8 aciertos de 10 |
| D-19 | 2026-11-29 | Publicación en Vercel |
| D-20 | 2026-11-29 | Los módulos se abren libremente |
| D-21 | 2026-11-29 | La publicación se hará más adelante, cuando el autor lo indique |
| D-22 | 2026-11-30 | El primer módulo es "Números hasta el 9.999" y sirve de base para los demás |
| D-23 | 2026-11-30 | Recorrido común a todos los módulos; escenas y ejercicios propios de cada uno |
| D-24 | 2026-11-30 | Autoguardado con cada ejercicio resuelto |
| D-25 | 2026-11-30 | "Cuentas" es una sección aparte, de práctica pura |
| D-26 | 2026-11-30 | Las cuentas se corrigen al terminarlas |
| D-27 | 2026-11-30 | Cada perfil elige cómo resta y todos los niveles están abiertos |
| D-28 | 2026-11-30 | Los niveles con decimales quedan para más adelante |
| D-29 | 2026-11-30 | La división se escribe en caja, sin pedir las restas |
| D-30 | 2026-12-01 | Un resultado de la tabla se domina con dos aciertos y es el mismo en los dos órdenes |
| D-31 | 2026-12-01 | Los logros se harán al completar todo 3.º y antes de empezar otros cursos |
| D-32 | 2026-12-03 | Con 3.º completo, lo siguiente es la primera versión de logros y recompensas, y después los módulos de 1.º |
| D-33 | 2026-12-03 | Logros de módulos: solo cuentan los que tienen lección, sumando entre cursos |
| D-34 | 2026-12-03 | Logros de la tabla: 1 tabla, 5 tablas y la tabla entera |
| D-35 | 2026-12-03 | Logros de Cuentas por aciertos: 1, 5, 10, 20, 50, 100 y 500 (secreto) |
| D-36 | 2026-12-03 | Un Maty por perfil: es su foto y el que acompaña en toda la app |
| D-37 | 2026-12-03 | Ajustes en dos sitios: el engranaje de cada perfil y la zona de mayores en «¿Quién va a jugar?» |
| D-38 | 2026-12-03 | La zona de mayores se protege con una multiplicación difícil, sin contraseñas |
| D-39 | 2026-12-03 | Temas de colores por perfil: cuatro estaciones libres y uno más por cada logro secreto |
| D-40 | 2026-12-07 | Lectura en voz alta con las voces locales del dispositivo (nunca las que envían el texto a un servidor), antes de los módulos de 1.º |
| D-41 | 2026-12-20 | 4.º sigue la programación del CEIP Salvador de Madariaga: sus 12 unidades, con la 7 y la 12 partidas en dos módulos (14 en total) |
| D-42 | 2026-12-20 | Los decimales y el dinero van en centésimas y céntimos enteros, y se escriben con coma |

---

## 12. Plan por fases

### F0 — Base y estilo
- [x] Proyecto, convenciones y primer universo visual
- [x] Temas de 3.º
- [x] Prueba pixel con Maty
- [x] Decidir el estilo: pixel

### F1 — PWA, perfiles y datos
- [x] PWA instalable y sin conexión
- [x] Preguntar quién juega en cada acceso
- [x] Perfil con chica/chico y curso
- [x] Modelo de datos versionado, migración y protección ante datos corruptos
- [ ] Revisión visual y prueba de instalación por el autor

### F2 — Motor de módulos y primer módulo
- [x] Recorrido Mira → Prueba → Practica → Cromo con autoguardado
- [x] Motor de lecciones por pasos y primeras piezas visuales
- [x] Sonidos suaves
- [x] Primera versión del módulo 1: Números hasta el 9.999
- [ ] Revisión del autor e iteraciones
- [ ] Probarlo con las niñas antes de seguir

### F3 — Sumas y restas
- [x] Generadores con tests y cuenta en vertical
- [x] Módulo 2 con los dos métodos de resta (falta revisión del autor)
- [x] Módulo 3: Rectas y ángulos (falta revisión del autor)
- [x] Sección Cuentas: suma y resta (adelantada y revisada)

### F4 — Multiplicación y división
- [x] Módulos 4 y 5 (falta revisión del autor)
- [x] Cuentas de multiplicar y dividir (adelantadas; falta revisión del autor)
- [x] Tabla pitagórica (adelantada; falta revisión del autor)
- [x] Módulos 6 y 7 (falta revisión del autor)

### F5 — Copias de seguridad
- [x] Exportar el JSON (falta revisión del autor)
- [x] Importar con validación y confirmación antes de sobrescribir (falta revisión del autor)

### F6 — Resto de 3.º
- [x] Módulo 8: Figuras planas (falta revisión del autor)
- [x] Módulo 12: Cuerpos geométricos (revisado)
- [x] Módulo 9: Medir longitudes (falta revisión del autor)
- [x] Módulos 10 y 11: Capacidad y peso, El reloj y el dinero (falta revisión del autor)
- [x] Módulo 13: Mitades y fracciones (revisado)
- [x] Módulo 14: Gráficos y azar (revisado)
- [x] Sistema de logros y recompensas, primera versión (D-31 a D-36; falta revisión del autor)

### F7 — 1.º
- [x] Módulo 1: Los números hasta el 9 (falta revisión del autor)
- [x] Módulo 2: Sumar y restar hasta 9 (falta revisión del autor)
- [x] Módulo 3: Los números hasta el 99 (falta revisión del autor)
- [x] Módulo 4: Sumas y restas hasta 99 (falta revisión del autor)
- [x] Módulo 5: Sumar igual y repartir (falta revisión del autor)
- [x] Módulo 6: Medir y comparar (falta revisión del autor)
- [x] Módulo 7: Delante, detrás, cerca y lejos (falta revisión del autor)
- [ ] Definir y producir el resto de módulos: figuras y cuerpos, el tiempo y el dinero, recuento y gráficos

### F8 — 4.º
- [x] Módulos 1 a 4: números de cinco cifras, sumas y restas grandes, multiplicación, tablas y gráficos (falta revisión del autor)
- [x] Módulos 5 y 6: división y fracciones (falta revisión del autor)
- [x] Módulos 7 y 8: décimas y centésimas, euros y céntimos (falta revisión del autor)
- [x] Módulos 9 a 12: rectas y circunferencia, tiempo, longitudes, capacidad y masa (falta revisión del autor)
- [x] Módulos 13 y 14: áreas y cuerpos geométricos (falta revisión del autor)
- [ ] Revisión del autor y probarlos con las niñas

**MVP:** F1 a F5. Los logros pasan al final de F6.

### Publicación
- [ ] Publicar en Vercel, cuando el autor lo indique (D-21)

### Más adelante
- Reto del día (validado; falta decidir cuándo y cómo).
- Chatbot con IA usando una clave propia (dónde se guarda, qué puede responder, qué datos se envían y cuánto cuesta).
- Compartir logros o progreso.

---

## 13. Ideas y preguntas

### Ideas

| ID | Idea | Estado |
| --- | --- | --- |
| I-01 | PWA instalable y sin conexión | **Validada** (F1) |
| I-05 | Reto del día | **Validada**, sin fecha |
| I-11 | Sonidos suaves, desactivables | **Validada** (F2) |
| I-12 | Tabla pitagórica interactiva | **Validada** (F4) |
| I-02 | Zona de mayores con progreso y errores frecuentes | En espera |
| I-03 | Repaso de fallos | En espera |
| I-04 | Dificultad que se ajusta sola | En espera |
| I-06 | Leer en voz alta (importante para 1.º) | **Validada** (D-40) |
| I-07 | Pistas visuales de Maty | En espera |
| I-08 | Problemas con enunciado generados | En espera |
| I-09 | Accesorios para Maty | En espera |
| I-10 | Hojas imprimibles | En espera |
| I-13 | Reto cooperativo entre hermanas | En espera |
| I-14 | Recordatorio de exportar | En espera |

### Preguntas abiertas

| ID | Pregunta | Bloquea |
| --- | --- | --- |
| P-09 | ¿Qué gusta más de la web de referencia: los pasos, el movimiento o el estilo? | F2 |
| P-12 | ¿Dominio propio o el que da Vercel? | Publicación |
| P-15 | ¿En el colegio escriben los millares con punto (3.425) o sin él (3425)? Ahora va con punto | F2 |

---

## 14. Historial

| Fecha | Cambio |
| --- | --- |
| 2026-11-29 | Primera versión del roadmap |
| 2026-11-29 | Respuestas iniciales, temas y experiencia de 3.º, plan por fases revisado |
| 2026-11-29 | Prueba visual pixel con Maty ajolote |
| 2026-11-29 | Estilo pixel adoptado, animaciones suaves, `DESIGN.md` reescrito |
| 2026-11-29 | F1: PWA, quién juega en cada acceso, perfil completo y datos versionados y protegidos |
| 2026-11-30 | Motor de módulos y primera versión del módulo 1 |
| 2026-11-30 | Cuentas: primera versión de suma y resta |
| 2026-11-30 | Cuentas: multiplicación y división |
| 2026-12-01 | Módulos 2 y 3 de 3.º y tabla pitagórica |
| 2026-12-01 | Módulos 4 y 5 de 3.º; Cuentas y módulo 4 suman a la tabla |
| 2026-12-01 | Módulos 6 y 7 de 3.º; los logros pasan al final del curso |
| 2026-12-02 | Módulos 8 y 9 de 3.º: figuras planas y medir longitudes |
| 2026-12-02 | Módulos 10 y 11 de 3.º: capacidad y peso, el reloj y el dinero |
| 2026-12-03 | Módulos 12 y 13 de 3.º: cuerpos geométricos, mitades y fracciones |
| 2026-12-03 | Módulo 14 de 3.º: gráficos y azar; el curso queda con todos sus módulos. La cuenta de la fracción de una cantidad se explica en el 13 |
| 2026-12-03 | Módulo 14 revisado. Siguiente: logros y recompensas, y después 1.º |
| 2026-12-03 | Logros y recompensas, primera versión |
| 2026-12-03 | Ajustes del perfil y zona de mayores: copias de seguridad, borrados, instalación y movimiento |
| 2026-12-03 | Temas de colores: estaciones y temas secretos |
| 2026-12-07 | Lectura en voz alta, primera versión (falta revisión del autor y probarla en tablet) |
| 2026-12-10 | Módulos 1 y 2 de 1.º: los números hasta el 9, sumar y restar hasta 9 |
| 2026-12-13 | Módulos 3 a 6 de 1.º: números hasta el 99, sumas y restas hasta 99, sumar igual y repartir, medir y comparar |
| 2026-12-14 | Módulo 7 de 1.º: delante, detrás, cerca y lejos |
| 2026-12-20 | 4.º completo: los 14 módulos, con teclado de coma, tabla de posiciones de cinco cifras y tabla de doble entrada; varias piezas pasan a `src/componentes/` al usarlas dos cursos |
