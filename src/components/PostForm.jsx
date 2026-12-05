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

      <label className="campo-archivo">
        {preview ? 'Cambiar imagen' : 'Elegir imagen'}
        <input type="file" accept="image/*" onChange={manejarArchivo} />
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
