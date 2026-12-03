---
name: Maty
description: Un álbum de cromos en un estanque pixel. Cada curso es un álbum, cada módulo un hueco que gana un cromo, y Maty el ajolote acompaña.
colors:
  page: "#c4ecef"
  paper: "#fffdf4"
  ink: "#12284a"
  ink-soft: "#2c466b"
  muted: "#55698a"
  water: "#135a8c"
  water-deep: "#0b3d66"
  water-hover: "#072c4c"
  accent: "#b01f57"
  sun: "#ffd23f"
  white: "#ffffff"
  sticker-tomato: "#cf3322"
  sticker-amber: "#a96a00"
  sticker-grass: "#167f45"
  sticker-violet: "#5b3fd9"
  sticker-sky: "#0a6aa8"
  sticker-pink: "#c7307e"
typography:
  display:
    fontFamily: "'Pixelify Sans', 'Trebuchet MS', sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 0.95rem + 0.4vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0"
---

# Design System: Maty

Estado: estilo pixel aceptado por el autor el 2026-11-29. Sustituye al álbum de formas redondeadas (recuperable en el commit `52e720d`).

## Idea

**"El álbum del estanque".** Cada curso es un álbum, cada módulo un hueco numerado y dominarlo pega un cromo. El mundo es un estanque en píxel: agua clara con burbujas, barra azul y Maty, un ajolote rosa.

El píxel está en **el dibujo**: marcos, sprites, motivos y tipografía de títulos. **El movimiento es suave**, nunca a saltos. Las matemáticas mandan sobre la decoración y los controles siguen siendo estándar.

## Color

Los colores que siguen son los de **Invierno**, el tema predeterminado. Cada perfil puede elegir otro (`src/data/themes.ts`): cambian `page`, el dibujo del fondo, la barra (`water`), `accent`, `sun` y los tintes de los cromos. `ink` y `paper` no cambian nunca, y todos los temas tienen fondo claro y contraste AA, comprobado en los tests.

- **Page** `#c4ecef`: fondo, con burbujas blancas tenues.
- **Paper** `#fffdf4`: superficies (hueco activo, bocadillo, diálogo, campos).
- **Ink** `#12284a`: texto, marcos y foco. **Ink soft** `#2c466b`: texto secundario.
- **Water** `#135a8c` y **Water deep** `#0b3d66`: barra, pestañas, marco del diálogo.
- **Accent** `#b01f57`: acciones principales.
- **Sun** `#ffd23f`: pestaña actual, halo del siguiente hueco y selección de texto.
- **Cromos:** seis tintes en rotación, solo para cromos ganados. Un hueco pendiente nunca tiene color.
- Los colores de perfil están en `src/data/swatches.ts` y los de Maty en `maty.utils.ts`.

## Tipografía

- **Pixelify Sans** (400): logo, títulos, números de hueco y pestañas.
- **Atkinson Hyperlegible** (400 y 700): todo lo que se lee y las cifras de contenido matemático.
- Nada que haya que leer baja de 1rem (0.95rem solo en metadatos repetidos). Los textos largos nunca van en la tipografía pixel.

## Formas y profundidad

- Sin radios.
- Marco escalonado: `--frame`, cuatro sombras sin desenfoque de 4 px en `ink`. Deja 4 px de aire alrededor para que no se corte.
- Hueco pendiente: borde discontinuo de 4 px sobre relleno translúcido.
- Siguiente hueco: marco más halo `sun` de 10 px.
- Sin sombras difuminadas, brillos ni inclinaciones.

## Componentes

- **Barra:** azul, fija; pestañas de 4.4 × 3.2rem, la actual en `sun` con marco.
- **Presentación del álbum:** Maty junto al título y una frase en bocadillo.
- **Hueco:** mínimo 15rem de alto; estados pendiente, siguiente y completado, distinguibles sin color y descritos en `aria-label`.
- **Cromo:** tinte, borde blanco de 4 px, marco, número y motivo pixel de 8 × 8.
- **Botones:** principal en `accent`, secundario en `paper`; 3.4rem de alto; al pulsar bajan 4 px.
- **Diálogo:** `<dialog>` nativo, marco más anillo `water`.
- **Opciones:** botones de radio como fichas con marco; la elegida en `sun` con contorno.
- **Aviso:** ficha en `paper` fija abajo, con sus botones; nunca tapa un diálogo.
- **Módulo:** barra azul (volver, título, sonido), recorrido de cuatro fases y una pizarra en `paper` donde ocurre todo. Una acción principal por momento.
- **Bocadillo de Maty:** bajo la pizarra; solo aparece cuando tiene algo que decir.
- **Casillas de avance:** actual en `sun`, acierto en `water`, fallo tachado.
- **Cuenta en vertical:** cifras grandes en columnas con su inicial (U, D, C…); resultado en casillas con marco, llevadas en casillas pequeñas discontinuas y en `accent`. Casilla activa en `sun`; columna mal con borde discontinuo. Al multiplicar por dos cifras, las filas intermedias van en casillas discontinuas.
- **Caja de dividir:** dividendo a la izquierda y divisor encerrado por una línea de 4px a la izquierda y debajo; resto y cociente en casillas con marco y su nombre.
- **Geometría:** trazos en `ink` de 5 unidades, puntos y arco en `accent`; una flecha significa que la línea sigue.
- **Cuadrículas:** la de posiciones lleva letras abajo y números a la izquierda; en la de simetría las casillas dadas son `water`, las pintadas `accent` con cuadro interior y el eje es discontinuo.
- **Tabla pitagórica:** resultado a medias con borde discontinuo, dominado en `water` y negrita; el elegido en `sun` con borde, y su fila y columna en amarillo suave.
- **Repartos:** platos con borde `ink` y objetos cuadrados en `water`; lo que sobra va aparte, en `accent` con borde discontinuo y la palabra "Sobran".
- **Base diez:** millar violeta, centena roja, decena azul, unidad verde; el color nunca es la única pista.
- **Copa y engranaje:** botones de la cabecera junto al perfil; la copa actual va en `paper` y el engranaje en `sun`.
- **Ficha de ajustes** (`.panel`): `paper` con marco, título pixel. Lo que no se puede deshacer pide confirmación en un diálogo, con el foco en «Cancelar».
- **Logro:** conseguido en `paper` con marco y su recompensa a color; pendiente con borde discontinuo y la muestra en gris. Una recompensa pendiente lleva candado; una puesta va en `sun`.
- **Celebración:** diálogo a pantalla completa, ficha en `paper` con anillo `sun`, confeti cuadrado con los tintes de cromo y la recompensa que cae girando. Se cierra a mano; sin confeti con movimiento reducido.
- **Aspecto de Maty:** colores que sustituyen la paleta y complementos como matrices sobre el sprite (`src/data/rewards.ts`); un sombrero hace el dibujo más alto, no lo tapa.
- **Maty:** SVG generado desde una matriz de 24 × 19 (`PixelSprite`). Estados `idle` (parpadea) y `happy`.

## Movimiento

- Curva `cubic-bezier(0.16, 1, 0.3, 1)`; 0.2 a 0.4 s en estados y entradas.
- **Pegar cromo** (0.7 s): baja girando y se asienta en el hueco. Es el momento de recompensa; se reutiliza en los logros.
- **Maty** flota 6 px en 3.2 s. El parpadeo es lo único instantáneo.
- **Explicaciones:** solo cinco movimientos (aparecer, caer, viajar, resaltar, trazar), encadenados por segundos y con una imagen final fija.
- Prohibido `steps()` para mover o escalar.
- Con `prefers-reduced-motion` se muestra el estado final sin movimiento.

## Hacer y no hacer

- Una acción principal y un siguiente paso por pantalla.
- Objetivos táctiles de 3rem como mínimo.
- Iconos y sprites en SVG, nunca emoji.
- Textos cortos y cálidos en español (es-ES), de tú.
- Sin cronómetros, rankings ni presión por rachas.
- Sin contenido matemático sobre fondos con textura.
