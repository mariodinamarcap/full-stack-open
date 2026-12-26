import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('al crear un blog, llama a crearBlog con los datos correctos', async () => {
  const espia = vi.fn()
  render(<BlogForm crearBlog={espia} />)

  const user = userEvent.setup()

  const campos = screen.getAllByRole('textbox')

  await user.type(campos[0], 'Mi blog')
  await user.type(campos[1], 'Mario')
  await user.type(campos[2], 'url')

  const botonCreate = screen.getByText('create')
  await user.click(botonCreate)

  expect(espia.mock.calls).toHaveLength(1)
  expect(espia.mock.calls[0][0].title).toBe('Mi blog')
  expect(espia.mock.calls[0][0].author).toBe('Mario')
  expect(espia.mock.calls[0][0].url).toBe('url')
})