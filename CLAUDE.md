# Maty — convenciones de código

Después de una implementar una feature entera, corre tests, linter y typecheck. NUNCA levantes el proyecto para hacer correciones visuales: esto es un trabajo humano.

## Naming (kebab-case)

Todos los componentes, funciones y archivos usan **kebab-case** y en inglés.

```
✅ button-primary.tsx  |  format-score.ts  |  cuenta-restas/
❌ ButtonPrimary.tsx   |  formatScore.ts   |  CuentaRestas/
```

## Carpetas

| Qué                                                       | Dónde                    |
| --------------------------------------------------------- | ------------------------ |
| Componentes reutilizables (modales, dropdowns, tooltips…) | `src/componentes/`       |
| Composición de varios componentes (flujos/módulos)        | `src/features/`          |
| Vistas / pantallas                                        | `src/views/`             |
| Utilidades a nivel proyecto                               | `src/lib/`               |
| Data local (JSON, generadores procedurales)               | `src/data/`              |
| Iconos SVG como componentes React                         | `src/componentes/icons/` |

## Un componente = un archivo = una carpeta

Prohibido más de un componente por archivo. Cada componente vive en su carpeta:

```
src/componentes/modal/modal.tsx
src/componentes/icons/star.tsx
```

Hijos usados solo por un padre → anidados bajo el padre:

```
src/componentes/cuenta-card/cuenta-card.tsx
src/componentes/cuenta-card/score-badge/score-badge.tsx
```

## Utilidades

- **Proyecto**: `src/lib/nombre-util.ts`
- **Componente**: colocadas junto al componente como `nombre-componente.utils.ts`

```
src/componentes/modal/modal.tsx
src/componentes/modal/modal.utils.ts
src/lib/random-seed.ts
```

## Data local

La mayor parte de la data vive en local (no BBDD): JSON estáticos o generación procedural de cuentas/ejercicios en `src/data/`.

```
src/data/niveles.json
src/data/generar-cuentas.ts
```

## Tests (Vitest)

Solo testear funciones de utilidad con lógica que importe (generadores de cuentas, validaciones, transformaciones). Colocar el test junto al archivo: `nombre.utils.test.ts` o `nombre.test.ts` en `src/lib/` / `src/data/`.

```
✅ src/data/generar-sumas.test.ts   — bordes, rangos, invariantes
❌ Tests de componentes / DOM     — si un dropdown abre, si se pinta un div, snapshots de UI
```

No escribir tests de React Testing Library ni de renderizado. Si no hay lógica útil que cubrir, no crear tests.


## Contribuir

El flujo de issues y pull requests está en `CONTRIBUTING.md`.

## Agentes

@AGENTS.md
