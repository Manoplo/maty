# Seguridad

Maty es una app estática para niñas y niños. No hay cuentas, backend ni analítica. Aun así, un fallo puede afectar a quien la usa o a su dispositivo.

## Qué cubre este documento

- La aplicación publicada en [maty-sigma.vercel.app](https://maty-sigma.vercel.app)
- El código de este repositorio
- La PWA (service worker, instalación, caché)

## Cómo informar

No abras un issue público.

Usa el informe privado de GitHub: [Security → Report a vulnerability](https://github.com/Manoplo/maty/security/advisories/new).

Si esa vía no te aparece, escribe al mantenedor desde su perfil de GitHub ([@Manoplo](https://github.com/Manoplo)) y pide un canal privado. No pegues el detalle del fallo en un issue, un PR ni un comentario.

Incluye, si puedes:

- Qué ocurre y cómo repetirlo
- Versión o commit
- Navegador y dispositivo
- Impacto que ves (datos en el dispositivo, service worker, XSS, etc.)

## Qué esperar

El mantenedor confirmará que lo ha leído y te dirá si hace falta más detalle. Cuando el arreglo esté publicado, se podrá contar el problema con calma.

## Privacidad de quien usa Maty

Los nombres y el progreso se guardan solo en el navegador (`localStorage`). Maty no los envía a ningún sitio. Basta con un nombre o un apodo. Si se borran los datos del navegador, el progreso se pierde.

No pidas a una niña o un niño datos personales en un issue, una captura o un ejemplo.
