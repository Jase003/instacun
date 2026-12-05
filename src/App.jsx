import { useState } from 'react'
import Menu from './components/Menu'
import PostForm from './components/PostForm'
import Post from './components/Post'
import Footer from './components/Footer'
import './App.css'

function App() {
  // La lista de posts vive aquí: es el dato que comparten el formulario y el feed.
  const [posts, setPosts] = useState([])

  function agregarPost(nuevoPost) {
    // Crear un array NUEVO, no modificar el anterior.
    setPosts((anteriores) => [nuevoPost, ...anteriores])
  }

  return (
    <>
      <Menu />
      <main className="contenido">
        <PostForm onPublicar={agregarPost} />

        {posts.length === 0 ? (
          <p className="vacio">Todavía no hay publicaciones. ¡Sube la primera!</p>
        ) : (
          posts.map((post) => (
            <Post key={post.id} texto={post.texto} imagen={post.imagen} />
          ))
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
