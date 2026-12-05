import { useState } from 'react'

function PostForm({ onPublicar }) {
  const [texto, setTexto] = useState('')
  const [archivo, setArchivo] = useState(null)
  const [preview, setPreview] = useState(null)
  const [publicando, setPublicando] = useState(false)
  const [error, setError] = useState(null)

  function manejarArchivo(evento) {
    const elegido = evento.target.files[0]
    if (!elegido) return

    setArchivo(elegido)
    setPreview(URL.createObjectURL(elegido))
    setError(null)
  }

  async function manejarEnvio(evento) {
    evento.preventDefault()
    if (!archivo) return

    setPublicando(true)
    setError(null)

    try {
      await onPublicar(archivo, texto)
      setTexto('')
      setArchivo(null)
      setPreview(null)
      evento.target.reset()
    } catch (fallo) {
      console.error(fallo)
      setError('No se pudo publicar. Inténtalo de nuevo.')
    } finally {
      setPublicando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>Nueva publicación</h2>

      <label className="boton-subir">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5" />
          <path d="M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708z" />
        </svg>
        {preview ? 'Cambiar imagen' : 'Subir imagen'}
        <input
          type="file"
          className="input-archivo"
          accept="image/*"
          onChange={manejarArchivo}
        />
      </label>

      {preview && <img src={preview} alt="Vista previa" className="preview" />}

      <textarea
        className="comentarios"
        placeholder="Escribe un pie de foto..."
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button
        type="submit"
        className="like-button"
        disabled={!archivo || publicando}
      >
        {publicando ? 'Publicando...' : 'Publicar'}
      </button>
    </form>
  )
}

export default PostForm
