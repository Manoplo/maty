# Revisión de niveles

Lista viva de preguntas cuya dificultad hay que revisar. Se amplía cuando el autor prueba la app y, sobre todo, cuando la usan niñas y niños de verdad. Aquí se anota; el cambio en el código se hace después, con cada entrada ya decidida.

## Cómo usar este documento

- **Una entrada por pregunta o grupo de preguntas.** Indica dónde está en el código, por qué parece difícil y qué se propone.
- **Estados:** `pendiente` (anotada), `decidida` (se sabe qué cambiar), `hecha` (ya está en el código, con la fecha) y `descartada` (se deja como está, con el motivo).
- **Quién lo dice:** el autor, o una niña o un niño probando (con su curso y la fecha).
- **Antes de cambiar un generador**, recuerda que el criterio de cada módulo es 8 aciertos de 10 y que los generadores tienen tests de rango en `src/data/`.

## Primera revisión: 2026-12-02

Tras probar los módulos 1 a 7 de 3.º, el autor considera que **algunas preguntas de multiplicar y de dividir tienen un nivel algo alto**. Todavía no se ha concretado cuáles; las siguientes son las candidatas más probables, a confirmar con quien las pruebe.

### Módulo 4: Las tablas de multiplicar

| Pregunta | Dónde | Por qué puede ser alta | Propuesta | Estado |
| --- | --- | --- | --- | --- |
| El doble y el triple de números de hasta 450 y 120 | `generate-tables.ts`, `tablesSeries` | Son sumas con llevadas hechas de cabeza, no tablas | Bajar a dobles hasta 100 y triples hasta 50 | pendiente |
| Productos de cualquier tabla del 2 al 9 | `generate-tables.ts`, `factor` | Mezclan las tablas difíciles (7, 8, 9) con las fáciles desde el primer ejercicio | Que una serie lleve más de las tablas ya dominadas en la tabla pitagórica | pendiente |
| El número que falta (`6 × ¿? = 42`) | `generate-tables.ts`, tipo `missing` | Es la división disfrazada y se ve antes del módulo 6 | Dejarlo con tablas del 2, 5 y 10 | pendiente |

### Módulo 5: Multiplicar números grandes

| Pregunta | Dónde | Por qué puede ser alta | Propuesta | Estado |
| --- | --- | --- | --- | --- |
| Dos multiplicaciones por dos cifras en cada serie | `generate-products.ts`, `productsSeries` (`generateAccounts('multiplication', 4)`) | Con 8 de 10 para el cromo, dos fallos en esas cuentas bastan para no pasar. Los números llegan a tres cifras por dos | Una sola por dos cifras, con la de arriba de dos cifras | pendiente |
| Tres cifras por una cifra | `generate-products.ts`, `productsSeries` | Con llevadas en las tres columnas | Dos cifras por una cifra en dos de las tres | pendiente |
| Propiedades: distributiva, conmutativa y asociativa | `generate-products.ts`, `distributive`, `associative` | Es un vocabulario y un razonamiento nuevos, no una cuenta | Solo la conmutativa; la distributiva con la cuadrícula visible | pendiente |
| Multiplicar por 1.000 y por 100 | `generate-products.ts`, `zeros` | Resultados de cuatro cifras con ceros | Empezar por 10 y 100 | pendiente |

### Módulo 6: Dividir es repartir

| Pregunta | Dónde | Por qué puede ser alta | Propuesta | Estado |
| --- | --- | --- | --- | --- |
| Reconocer dividendo, divisor y cociente | `generate-sharing.ts`, tipo `term` | Es vocabulario puro, sin contar ni repartir | Quitar una de las dos de la serie o dar pista con el reparto | pendiente |
| La relación con la multiplicación (`4 × ¿? = 20`) | `generate-sharing.ts`, tipo `inverse` | Exige saber la tabla y ver que dividir es lo contrario | Mostrar la cuadrícula de puntos al lado | pendiente |
| Elegir qué división describe un reparto | `generate-sharing.ts`, tipo `expression` | Hay que leer los signos de cada opción | Revisar si las opciones confunden | pendiente |

### Módulo 7: Practicar la división

| Pregunta | Dónde | Por qué puede ser alta | Propuesta | Estado |
| --- | --- | --- | --- | --- |
| Cinco divisiones en caja con dividendos de dos o tres cifras | `generate-divisions.ts`, `division` | Un cociente de dos o tres cifras exige bajar cifras, que aún no se ha visto en clase | Dos cifras de dividendo en las cinco, y tres cifras solo después | pendiente |
| La prueba de la división | `generate-divisions.ts`, `proof` | Hay que escribir `divisor × cociente + resto` y no confundir el orden | Dar la mitad de la expresión hecha | pendiente |
| Hallar el dividendo desde divisor, cociente y resto | `generate-divisions.ts`, tipo `dividend` | Es un razonamiento al revés | Quitarla o moverla al final de la serie | pendiente |
| Mitad de números de hasta 998 | `generate-divisions.ts`, tipo `half` | Con tres cifras y a veces con llevadas de decenas | Hasta 100 al principio | pendiente |
| Problema que pide el resto | `generate-divisions.ts`, `DIVISION_PROBLEMS` | Hay que decidir si se pide el cociente o lo que sobra | Que el enunciado repita «sobran» en la pregunta | pendiente |

### Módulo 11: El reloj y el dinero

| Pregunta | Dónde | Por qué puede ser alta | Propuesta | Estado |
| --- | --- | --- | --- | --- |
| Leer el reloj de agujas | `clock.tsx`, `read-clock` y las escenas del reloj | Las rayitas que dividen la esfera (60 marcas, con las de cada cinco más gruesas) son imprecisas o confusas y cuesta ver a qué minuto apunta la aguja | Darle una vuelta al dibujo: menos marcas, o solo las de cada cinco con números de minutos en el paso de cinco en cinco | pendiente |

### Cuentas (relacionado)

La sección Cuentas usa los mismos generadores (`generate-accounts.ts`). Si bajamos el nivel en los módulos, conviene ver si el nivel 4 de multiplicación (por dos cifras) y de división (dividendos de hasta 999) se mantiene o se ajusta.

## Ideas para ajustarlo después

- **Más peldaños antes de subir:** en vez de bajar el tope, hacer que las preguntas más difíciles salgan solo cuando se han superado las fáciles.
- **Un tope por curso:** que los dividendos de tres cifras o los productos por dos cifras sean de repaso o de 4.º.
- **Pistas más pronto:** en las preguntas nuevas, que Maty dé la pista desde el primer fallo.

## Registro de pruebas con niñas y niños

Añade una fila por cada sesión de prueba. Lo que se anota: quién, qué módulo, dónde se atascó, cuánto tardó y qué dijo.

| Fecha | Quién (curso) | Módulo | Qué pasó | Entradas relacionadas |
| --- | --- | --- | --- | --- |
| 2026-12-02 | Autor | Módulos 1 a 7 | Están bien, pero algunas preguntas de multiplicar y de dividir son algo altas | Primera revisión |
