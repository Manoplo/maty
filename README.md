<p align="center">
  <img src=".github/readme-banner.png" alt="Maty, un ajolote rosa de píxeles, junto al título MATY sobre el agua del estanque" width="720">
</p>

<p align="center">
  <a href="https://github.com/Manoplo/maty/actions/workflows/verify.yml"><img src="https://github.com/Manoplo/maty/actions/workflows/verify.yml/badge.svg" alt="Estado de Verify"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-135a8c" alt="Licencia MIT"></a>
  <a href="https://maty-sigma.vercel.app"><img src="https://img.shields.io/badge/abrir-Maty-b01f57" alt="Abrir Maty"></a>
</p>

# Maty

Mates de Primaria para aprender con calma. Cada curso es un álbum de cromos; cada módulo explica un concepto con una animación y luego deja practicar. Maty, un ajolote rosa, acompaña, lee en voz alta si se lo pides y celebra el esfuerzo, nunca la prisa.

**[Abrir la app](https://maty-sigma.vercel.app)** · funciona en el navegador, se puede instalar y sirve sin conexión.

## Qué hace

- Cursos de 1.º a 6.º de Primaria, con el currículo español como mapa.
- Cada módulo tiene cuatro momentos: **Mira** (la explicación), **Prueba**, **Practica** y el **cromo**.
- Cuentas de suma, resta, multiplicación y división, y la tabla pitagórica.
- Textos en español (es-ES), adaptados a chica o chico.
- Pensada para escritorio y tablet, con controles grandes y contraste AA.
- Sin cuentas, sin backend, sin analítica. El progreso se queda en el dispositivo.

Ahora mismo tienen lección **1.º (módulos 1 a 7)**, **3.º (los 14)** y **4.º (los 14)**. El resto de huecos son de ejemplo.

## Principios

1. Las matemáticas primero: las recompensas apoyan la práctica.
2. Explicar y luego practicar.
3. Se premia el esfuerzo y el progreso. Sin cronómetros, rankings ni rachas.
4. Equivocarse no penaliza.
5. Los datos no salen del dispositivo.

## Arrancar

Hace falta [Node.js 24](https://nodejs.org/) o superior y [pnpm](https://pnpm.io/) 12.

```bash
pnpm install
pnpm dev
```

La app queda en `http://localhost:5173`.

| Orden | Qué hace |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm verify` | Lint, typecheck, tests y build |
| `pnpm lint` | Oxlint |
| `pnpm typecheck` | TypeScript |
| `pnpm test` | Vitest |
| `pnpm build` | Build de producción |
| `pnpm preview` | Sirve el build |
| `pnpm icons` | Regenera los iconos de la PWA a partir del sprite de Maty |

## Cómo está organizado

| Dónde | Qué |
| --- | --- |
| `src/views/` | Pantallas |
| `src/features/` | Módulos y flujos |
| `src/componentes/` | Piezas reutilizables |
| `src/data/` | Currículo, lecciones y generadores |
| `src/lib/` | Utilidades de proyecto |
| `maty-roadmap.md` | Qué es Maty, qué está decidido y qué falta |
| `DESIGN.md` | El estanque pixel, Maty y los componentes |
| `CLAUDE.md` | Convenciones de código |

Un módulo nuevo cumple el contrato de `src/features/module-player/` y se apunta en `src/features/module-registry/module-registry.ts`.

## Contribuir

Las propuestas van por pull request a `master`. Antes de abrirla, `pnpm verify` tiene que pasar.

Lee [CONTRIBUTING.md](CONTRIBUTING.md) para el entorno, las convenciones y cómo tratar el contenido curricular. El código de conducta está en [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Los fallos de seguridad se cuentan en privado, como explica [SECURITY.md](SECURITY.md).

## Privacidad

No hay cuentas, publicidad ni analítica. Los nombres y el progreso se guardan solo en el navegador. Basta con un nombre o un apodo. Si se borran los datos del navegador, el progreso se pierde.

## Licencia

[MIT](LICENSE) © 2026 Manuel Martín
