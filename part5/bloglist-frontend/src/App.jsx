import { useState, useEffect, useRef } from 'react'
import BlogView from './components/BlogView'
import blogService from './services/blogs'
import loginService from './services/login'
import Notificacion from './components/Notification'
import Desplegable from './components/Desplegable'
import BlogForm from './components/BlogForm'
import { Link, Routes, Route, useNavigate } from 'react-router-dom'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notificacion, setNotificacion] = useState(null)


  const desplegableRef = useRef()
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
    desplegableRef.current.abrirOCerrar()
    const blogCreado = await blogService.create(nuevoBlog)
    setBlogs(blogs.concat(blogCreado))
    setNotificacion({ message: `a new blog ${blogCreado.title} by ${blogCreado.author} added`, type: 'success' })
    setTimeout(() => { setNotificacion(null) }, 5000)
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
    }
  }

  return (
    <div>
      <Notificacion notificacion={notificacion} />
      <div>
        <Link to="/">blogs</Link>
        {user === null
          ? <Link to="/login">login</Link>
          : <span>{user.name} logged in <button onClick={handleLogout}>logout</button></span>
        }
      </div>
      <Routes>
        <Route path="/" element={
          <div>
            <h2>blogs</h2>
            {user && (
              <Desplegable textoBoton="crea tu blog" ref={desplegableRef}>
                <BlogForm crearBlog={addBlog} />
              </Desplegable>
            )}
            {[...blogs]
              .sort((a, b) => b.likes - a.likes)
              .map(blog =>
                <div key={blog.id} className="blog">
                  <Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link>
                </div>
              )}
          </div>
        } />

        <Route path="/login" element={
          <div>
            <h2>Log in to application</h2>
            <form onSubmit={handleLogin}>
              <div>
                <label>
                  username
                  <input
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                  />
                </label>
              </div>
              <div>
                <label>
                  password
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </label>
              </div>
              <button type="submit">login</button>
            </form>
          </div>
        } />

        <Route path="/blogs/:id" element={
          <BlogView blogs={blogs} darLike={darLike} borrarBlog={borrarBlog} usuario={user} />
        } />
      </Routes>
    </div>
  )

}

export default App