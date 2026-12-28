import { useState, useEffect } from 'react'
import BlogView from './components/BlogView'
import blogService from './services/blogs'
import loginService from './services/login'
import Notificacion from './components/Notification'
import BlogForm from './components/BlogForm'
import { Link, Routes, Route, useNavigate } from 'react-router-dom'
import { Pagina, Navegacion, Formulario, Etiqueta, Campo, Boton, FilaBlog } from './components/estilos'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notificacion, setNotificacion] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])
  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      setNotificacion({ message: 'error usuario o contraseña invalido', type: 'error' })
      setTimeout(() => { setNotificacion(null) }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    navigate('/')
  }

  const addBlog = async (nuevoBlog) => {
    const blogCreado = await blogService.create(nuevoBlog)
    setBlogs(blogs.concat(blogCreado))
    setNotificacion({ message: `a new blog ${blogCreado.title} by ${blogCreado.author} added`, type: 'success' })
    setTimeout(() => { setNotificacion(null) }, 5000)
    navigate('/')
  }

  const darLike = async (blog) => {
    const copia = { ...blog, likes: blog.likes + 1 }
    const blogActualizado = await blogService.update(blog.id, copia)
    setBlogs(blogs.map(b => b.id === blog.id ? blogActualizado : b))
  }

  const borrarBlog = async (blog) => {
    if (window.confirm(`eliminar blog ${blog.title} by ${blog.author}?`)) {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      navigate('/')
    }
  }

  return (
    <Pagina>
      <Navegacion>
        <Link to="/">blogs</Link>
        {user === null
          ? <Link to="/login">login</Link>
          : <>
            <Link to="/create">create new</Link>
            <span>{user.name} logged in</span>
            <Boton onClick={handleLogout}>logout</Boton>
          </>
        }
      </Navegacion>
      <Notificacion notificacion={notificacion} />
      <Routes>
        <Route path="/" element={
          <div>
            <h2>blogs</h2>
            {[...blogs]
              .sort((a, b) => b.likes - a.likes)
              .map(blog =>
                <FilaBlog key={blog.id} className="blog">
                  <Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link>
                </FilaBlog>
              )}
          </div>
        } />

        <Route path="/login" element={
          <div>
            <h2>Log in to application</h2>
            <Formulario onSubmit={handleLogin}>
              <Etiqueta>
                username
                <Campo
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </Etiqueta>
              <Etiqueta>
                password
                <Campo
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </Etiqueta>
              <Boton type="submit">login</Boton>
            </Formulario>
          </div>
        } />

        <Route path="/create" element={<BlogForm crearBlog={addBlog} />} />

        <Route path="/blogs/:id" element={
          <BlogView blogs={blogs} darLike={darLike} borrarBlog={borrarBlog} usuario={user} />
        } />
      </Routes>
    </Pagina>
  )

}

export default App