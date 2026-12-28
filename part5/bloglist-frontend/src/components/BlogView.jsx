import { useParams } from 'react-router-dom'
import { Tarjeta, Boton } from './estilos'

const BlogView = ({ blogs, darLike, borrarBlog, usuario }) => {
  const id = useParams().id
  const blog = blogs.find(blog => blog.id === id)

  if (!blog) {
    return null
  }

  return (
    <Tarjeta>
      <h2>{blog.title} {blog.author}</h2>
      <div><a href={blog.url}>{blog.url}</a></div>
      <p>
        likes {blog.likes}{' '}
        {usuario && <Boton onClick={() => darLike(blog)}>like</Boton>}
      </p>
      <p>added by {blog.user?.name}</p>
      {blog.user?.username === usuario?.username && (
        <Boton $peligro onClick={() => borrarBlog(blog)}>remove</Boton>
      )}
    </Tarjeta>
  )
}

export default BlogView
