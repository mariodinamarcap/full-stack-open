import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notificacion from './components/Notification'
import Desplegable from './components/Desplegable'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [notificacion, setNotificacion] = useState(null)


  const desplegableRef = useRef()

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
    } catch (error) {
      setNotificacion({ message: 'error usuario o contraseña invalido', type: 'error' })
      setTimeout(() => { setNotificacion(null) }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
  }

  const addBlog = async (event) => {
    event.preventDefault()
    const nuevoBlog = {
      title: title,
      author: author,
      url: url
    }
    desplegableRef.current.abrirOCerrar()

    const blogCreado = await blogService.create(nuevoBlog)
    setBlogs(blogs.concat(blogCreado))
    setNotificacion({ message: `a new blog ${blogCreado.title} by ${blogCreado.author} added`, type: 'success' })
    setTimeout(() => { setNotificacion(null) }, 5000)
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <Notificacion notificacion={notificacion} />
      {user === null
        ? <div>
          <h2>Log in to application</h2>
          <form onSubmit={handleLogin}>
            <div>
              username
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            <div>
              password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <button type="submit">login</button>
          </form>
        </div>
        : <div>
          <h2>blogs</h2>
          <p>{user.name} logged in</p>
          <button onClick={() => handleLogout()}>logout</button>
          <Desplegable textoBoton="crea tu blog" ref={desplegableRef}>
            <h2>create new</h2>
            <form onSubmit={addBlog}>
              <div>
                title:
                <input
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </div>
              <div>
                author:
                <input
                  type="text"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                />
              </div>
              <div>
                url:
                <input
                  type="text"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                />
              </div>
              <button type="submit">create</button>
            </form>
          </Desplegable>

          {blogs.map(blog =>
            <Blog key={blog.id} blog={blog} />
          )}
        </div>
      }
    </div>
  )

}

export default App