import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import BlogView from './BlogView'

const blog = {
  id: '123',
  title: 'hoy es navidad',
  author: 'Mario',
  url: 'url10',
  likes: 5,
  user: { username: 'mariachi', name: 'mario' },
}

const dibujar = (usuario) => {
  render(
    <MemoryRouter initialEntries={['/blogs/123']}>
      <Routes>
        <Route path="/blogs/:id" element={
          <BlogView blogs={[blog]} usuario={usuario} darLike={vi.fn()} borrarBlog={vi.fn()} />
        } />
      </Routes>
    </MemoryRouter>
  )
}

test('sin login, muestra la info y los likes, pero ningun boton', () => {
  dibujar(null)

  expect(screen.getByText('hoy es navidad Mario')).toBeInTheDocument()
  expect(screen.getByText('url10')).toBeInTheDocument()
  expect(screen.getByText('likes 5', { exact: false })).toBeInTheDocument()
  expect(screen.queryByText('like')).toBeNull()
  expect(screen.queryByText('remove')).toBeNull()
})

test('logueado sin ser el dueno, solo muestra el boton like', () => {
  dibujar({ username: 'otro', name: 'Otro Usuario' })

  expect(screen.getByText('like')).toBeInTheDocument()
  expect(screen.queryByText('remove')).toBeNull()
})

test('el dueno ve el boton like y el boton remove', () => {
  dibujar({ username: 'mariachi', name: 'mario' })

  expect(screen.getByText('like')).toBeInTheDocument()
  expect(screen.getByText('remove')).toBeInTheDocument()
})
