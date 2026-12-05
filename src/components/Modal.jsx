import { useEffect } from 'react'

function Modal({ abierto, onCerrar, children }) {
  useEffect(() => {
    if (!abierto) return

    function alPulsarTecla(evento) {
      if (evento.key === 'Escape') onCerrar()
    }

    // Escuchar Escape y bloquear el scroll de la página de fondo.
    document.addEventListener('keydown', alPulsarTecla)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', alPulsarTecla)
      document.body.style.overflow = ''
    }
  }, [abierto, onCerrar])

  if (!abierto) return null

  return (
    <div className="modal-fondo" onClick={onCerrar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Nueva publicación"
        onClick={(evento) => evento.stopPropagation()}
      >
        <button
          type="button"
          className="modal-cerrar"
          onClick={onCerrar}
          aria-label="Cerrar"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  )
}

export default Modal
