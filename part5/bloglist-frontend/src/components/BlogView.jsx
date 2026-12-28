import { useParams } from 'react-router-dom'

const BlogView = ({ blogs, darLike, borrarBlog, usuario }) => {
  const id = useParams().id
  const blog = blogs.find(blog => blog.id === id)

  if (!blog) {
    return null
  }

  return (
    <div>
      <h2>{blog.title} {blog.author}</h2>
      <div>{blog.url}</div>
      <div>
                likes {blog.likes}
        {usuario && <button onClick={() => darLike(blog)}>like</button>}
      </div>
      <div>added by {blog.user?.name}</div>
      {blog.user?.username === usuario?.username && (
        <button onClick={() => borrarBlog(blog)}>remove</button>
      )}
    </div>
  )
}

export default BlogView