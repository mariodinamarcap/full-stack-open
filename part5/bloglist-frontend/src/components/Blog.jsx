import { useState } from "react"

const Blog = ({ blog, darLike, borrarBlog, usuario }) => {
  const [visible, setVisible] = useState(false)

  return (
    <div>
      {blog.title} {blog.author}
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'hide' : 'view'}
      </button>

      {visible && (
        <div>
          <div>{blog.url}</div>
          <div>
            likes {blog.likes} <button onClick={() => darLike(blog)}>like</button>
          </div>
          <div>{blog.user?.name}</div>
          {blog.user?.username === usuario.username && (
            <button onClick={() => borrarBlog(blog)}>remove</button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog                                                