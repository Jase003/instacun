import Logo from './Logo'

function Footer() {
  return (
    <footer className="pie-pagina">
      <div className="pie-contenido">
        <div className="pie-bloque">
          <Logo className="pie-logo" />
          <p className="pie-descripcion">
            Red social de fotos sin registro de usuarios.
          </p>
          <p className="pie-meta">
            Proyecto académico · Desarrollo Web · Primer bloque · 26P06
          </p>
        </div>

        <div className="pie-bloque">
          <h3>Integrantes</h3>
          <ul>
            <li>[Integrante 1]</li>
            <li>[Integrante 2]</li>
            <li>[Integrante 3]</li>
            <li>[Integrante 4]</li>
          </ul>
        </div>

        <div className="pie-bloque">
          <h3>Información académica</h3>
          <p>Docente: Pedro Daniel Ospina Arias</p>
          <p>
            CUN · Corporación Unificada Nacional
            <br />
            de Educación Superior
          </p>
          <p className="pie-enlaces">
            <a
              href="https://github.com/Jase003/instacun"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://instacun.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              Demo
            </a>
          </p>
        </div>
      </div>

      <div className="pie-legal">
        <p>© 2026 InstaCUN · CUN · Hecho con React, Supabase y Vercel</p>
      </div>
    </footer>
  )
}

export default Footer
