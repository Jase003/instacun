import { useState } from 'react'

function PostForm({ onPublicar }) {
  const [texto, setTexto] = useState('')
  const [imagen, setImagen] = useState(null)

  function manejarArchivo(evento) {
    const archivo = evento.target.files[0]
    if (!archivo) return

    const lector = new FileReader()
    lector.onload = () => setImagen(lector.result)
    lector.readAsDataURL(archivo)
  }

  function manejarEnvio(evento) {
    evento.preventDefault()

    if (!imagen) return

    onPublicar({
      id: Date.now(),
      texto: texto,
      imagen: imagen,
    })

    setTexto('')
    setImagen(null)
    evento.target.reset()
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>Nueva publicación</h2>

      <label className="campo-archivo">
        {imagen ? 'Cambiar imagen' : 'Elegir imagen'}
        <input type="file" accept="image/*" onChange={manejarArchivo} />
      </label>

      {imagen && (
        <img src={imagen} alt="Vista previa" className="preview" />
      )}

      <textarea
        className="comentarios"
        placeholder="Escribe un pie de foto..."
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />

      <button type="submit" className="like-button" disabled={!imagen}>
        Publicar
      </button>
    </form>
  )
}

export default PostForm
