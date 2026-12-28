import styled from 'styled-components'

export const Pagina = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 1em;
  font-family: sans-serif;
`

export const Navegacion = styled.nav`
  display: flex;
  align-items: center;
  gap: 1em;
  padding: 0.8em 1em;
  margin-bottom: 1em;
  background: #2c3e50;
  border-radius: 6px;
  color: white;

  a {
    color: white;
    font-weight: bold;
    text-decoration: none;
  }
`

export const Formulario = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.8em;
  max-width: 320px;
`

export const Etiqueta = styled.label`
  display: flex;
  flex-direction: column;
  gap: 0.3em;
  font-weight: bold;
`

export const Campo = styled.input`
  padding: 0.5em;
  border: 1px solid #bbb;
  border-radius: 4px;
  font-size: 1em;
`

export const Boton = styled.button`
  padding: 0.5em 1em;
  border: none;
  border-radius: 4px;
  background: ${props => props.$peligro ? '#c0392b' : '#2980b9'};
  color: white;
  font-size: 1em;
  cursor: pointer;

  &:hover {
    opacity: 0.85;
  }
`

export const Aviso = styled.div`
  padding: 0.8em 1em;
  margin-bottom: 1em;
  border-radius: 6px;
  border: 2px solid ${props => props.$tipo === 'error' ? '#c0392b' : '#27ae60'};
  background: ${props => props.$tipo === 'error' ? '#fdecea' : '#eafaf1'};
  color: ${props => props.$tipo === 'error' ? '#c0392b' : '#1e8449'};
`

export const Tarjeta = styled.div`
  padding: 1em 1.5em;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);

  h2 {
    margin-top: 0;
  }
`

export const FilaBlog = styled.div`
  padding: 0.6em 0;
  border-bottom: 1px solid #eee;

  a {
    color: #2c3e50;
    text-decoration: none;
  }
`
