import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

test('muestra titulo y autor, pero no url ni likes', () => {
  const blog = {
    title: 'hoy es navidad',
    author: 'Mario',
    url: 'url10',
    likes: 5,
  }

  render(<Blog blog={blog} usuario={{ username: 'mariachi' }} />)

  const titulo = screen.getByText('hoy es navidad', { exact: false })
  expect(titulo).toBeInTheDocument()

  const autor = screen.getByText('Mario', { exact: false })
  expect(autor).toBeInTheDocument()

  const url = screen.queryByText('url10', { exact: false })
  expect(url).toBeNull()

  const likes = screen.queryByText('likes', { exact: false })
  expect(likes).toBeNull()
})

test('muestra url y likes al apretar view', async () => {
  const blog = {
    title: 'hoy es navidad',
    author: 'Mario',
    url: 'url10',
    likes: 5,
  }

  render(<Blog blog={blog} usuario={{ username: 'mariachi' }} />)

  const user = userEvent.setup()
  const boton = screen.getByText('view')
  await user.click(boton)

  const url = screen.getByText('url10', { exact: false })
  expect(url).toBeInTheDocument()

  const likes = screen.getByText('likes 5', { exact: false })
  expect(likes).toBeInTheDocument()
})