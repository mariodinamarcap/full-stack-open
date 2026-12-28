import { useState } from 'react'
import { Formulario, Etiqueta, Campo, Boton } from './estilos'

const BlogForm = ({ crearBlog }) => {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const enviar = (event) => {
    event.preventDefault()
    crearBlog({ title: title, author: author, url: url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <h2>create new</h2>
      <Formulario onSubmit={enviar}>
        <Etiqueta>
          title:
          <Campo
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </Etiqueta>
        <Etiqueta>
          author:
          <Campo
            type="text"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
          />
        </Etiqueta>
        <Etiqueta>
          url:
          <Campo
            type="text"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
        </Etiqueta>
        <Boton type="submit">create</Boton>
      </Formulario>
    </div>
  )
}

export default BlogForm