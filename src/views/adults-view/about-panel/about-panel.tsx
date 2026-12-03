export function AboutPanel() {
  return (
    <section className="panel">
      <h2>Acerca de Maty</h2>
      <p>Maty ayuda a niñas y niños de Primaria a aprender y practicar matemáticas.</p>
      <p>
        <b>Privacidad:</b> no hay cuentas, publicidad ni analítica. Los nombres y el progreso se guardan solo en este
        navegador y Maty no los envía a ningún sitio. Basta con un nombre o un apodo.
      </p>
      <p>Si se borran los datos del navegador, el progreso se pierde.</p>
      <p>Versión {__APP_VERSION__}</p>
    </section>
  )
}
