function Post({ texto, imagen }) {
  return (
    <section className="post">
      <p className="description">{texto}</p>
      <hr />
      <img src={imagen} alt="Imagen del post" className="img-post" />
      <hr />
      <div className="buttons">
        <button className="like-button">Me gusta</button>
      </div>

      <div className="comments-section">
        <h3>Comentarios</h3>
        <textarea
          className="comentarios"
          placeholder="Escribe tu comentario..."
          aria-label="Comentario"
        />
      </div>
    </section>
  )
}

export default Post
