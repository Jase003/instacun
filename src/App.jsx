import { useEffect, useState } from 'react'
import Menu from './components/Menu'
import PostForm from './components/PostForm'
import Post from './components/Post'
import Footer from './components/Footer'
import Modal from './components/Modal'
import { supabase } from './lib/supabase'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [modalAbierto, setModalAbierto] = useState(false)

  // Al montar el componente, traemos los posts de la base de datos.
  useEffect(() => {
    let activo = true

    async function cargarPosts() {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (!activo) return

      if (error) {
        console.error(error)
        setError('No se pudieron cargar las publicaciones.')
      } else {
        setPosts(data)
      }
      setCargando(false)
    }

    cargarPosts()

    return () => {
      activo = false
    }
  }, [])

  async function agregarPost(archivo, texto) {
    // 1. Subir la imagen al Storage con un nombre único.
    const extension = archivo.name.split('.').pop()
    const ruta = `${crypto.randomUUID()}.${extension}`

    const { error: errorSubida } = await supabase.storage
      .from('posts')
      .upload(ruta, archivo)

    if (errorSubida) throw errorSubida

    // 2. Obtener la URL pública de esa imagen.
    const { data: archivoPublico } = supabase.storage
      .from('posts')
      .getPublicUrl(ruta)

    // 3. Guardar la fila en la tabla con la URL.
    const { data: nuevoPost, error: errorInsert } = await supabase
      .from('posts')
      .insert({ texto: texto, imagen_url: archivoPublico.publicUrl })
      .select()
      .single()

    if (errorInsert) throw errorInsert

    // 4. Añadirlo arriba del feed y cerrar el modal.
    setPosts((anteriores) => [nuevoPost, ...anteriores])
    setModalAbierto(false)
  }

  return (
    <>
      <Menu />

      <main className="contenido">
        {error && <p className="error">{error}</p>}

        {cargando ? (
          <p className="vacio">Cargando publicaciones...</p>
        ) : posts.length === 0 ? (
          <p className="vacio">
            Todavía no hay publicaciones. Pulsa el botón + para subir la primera.
          </p>
        ) : (
          posts.map((post) => (
            <Post key={post.id} texto={post.texto} imagen={post.imagen_url} />
          ))
        )}
      </main>

      <Footer />

      <button
        type="button"
        className="fab"
        onClick={() => setModalAbierto(true)}
        aria-label="Nueva publicación"
      >
        +
      </button>

      <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)}>
        <PostForm onPublicar={agregarPost} />
      </Modal>
    </>
  )
}

export default App
