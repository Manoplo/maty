# Cómo contribuir a Maty

Gracias por querer echar una mano. Maty es una app para niñas y niños de Primaria: el contenido tiene que ser claro, calmado y correcto. Si algo de este documento choca con [`maty-roadmap.md`](maty-roadmap.md), manda el roadmap.

## Antes de ponerte

1. Mira si ya hay un issue o una conversación sobre lo mismo.
2. Si el cambio es grande (un módulo nuevo, un curso, un cambio de rumbo), abre un issue antes de escribir código.
3. Los fallos de seguridad no van en un issue público: sigue [SECURITY.md](SECURITY.md).

## Entorno

- Node.js 24 o superior (hay un `.nvmrc`)
- pnpm 12 (`packageManager` en `package.json`)

```bash
pnpm install
pnpm dev
```

Antes de pedir revisión:

```bash
pnpm verify
```

Eso corre lint, typecheck, tests y build. En GitHub lo mismo lo hace el workflow **Verify**.

## Cómo trabajar

1. Parte de `master`.
2. Crea una rama: `feat/…`, `fix/…` o `docs/…`.
3. Haz commits pequeños y entendibles.
4. Abre una pull request hacia `master`. `master` no admite pushes directos.

La revisión visual (espaciados, color, si Maty queda bien) la hace una persona. En la PR basta con decir qué pantalla hay que mirar.

## Convenciones de código

Están en [`CLAUDE.md`](CLAUDE.md). Lo esencial:

- Archivos, carpetas, componentes y funciones en **kebab-case** y en **inglés**.
- Un componente = un archivo = una carpeta, dentro de `src/componentes/`, `src/features/` o `src/views/`.
- Utilidades de proyecto en `src/lib/`. Utilidades de un componente, junto a él: `nombre.utils.ts`.
- Datos locales (JSON o generadores) en `src/data/`.
- Iconos SVG como componentes en `src/componentes/icons/`.
- Textos de la interfaz en español (es-ES), de tú, cortos. Iconos y sprites en SVG, nunca emoji.

## Tests

Solo se testean funciones con lógica que importe: generadores, validaciones, transformaciones. El test vive junto al archivo: `nombre.test.ts` o `nombre.utils.test.ts`.

No se escriben tests de React Testing Library, de DOM ni snapshots de UI. Si no hay lógica útil que cubrir, no se crea el test.

Si tocas un generador, cubre bordes, rangos e invariantes. El criterio de un módulo es 8 aciertos de 10.

## Contenido curricular

Los enunciados, rangos y explicaciones forman parte del producto, no son un detalle.

- 1.º y 4.º siguen el currículo / programaciones de la Comunidad de Madrid citadas en el roadmap.
- 3.º está destilado de las programaciones que también figuran allí.
- Un módulo nuevo necesita lección (`*-lesson.ts`), generador con tests, escena si hace falta y alta en `module-registry.ts`.
- Si una pregunta parece demasiado difícil, anótala en [`review-levels.md`](review-levels.md) en vez de cambiar el nivel a ojo.

No inventes cifras de uso, testimonios ni “esto lo pide el currículo” si no está contrastado.

## Diseño

La referencia visual es [`DESIGN.md`](DESIGN.md): estanque pixel, Maty, sin radios, marcos escalonados. Las matemáticas mandan sobre la decoración. Sin cronómetros, rankings ni presión por rachas.

## Qué no entra sin hablarlo antes

- Cuentas, backend, analítica o cualquier petición a terceros.
- Sacar datos del dispositivo.
- Cambiar la licencia o el tono de la app.

## Pull requests

En la descripción cuenta el qué y el porqué. Si el cambio se ve en pantalla, dilo: la revisión visual es humana.

Al abrir la PR, **Verify** tiene que quedar en verde.
