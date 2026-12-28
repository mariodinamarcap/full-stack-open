import { Aviso } from './estilos'

const Notificacion = ({ notificacion }) => {
  if (notificacion === null)
    return null
  return <Aviso $tipo={notificacion.type}>
    {notificacion.message}
  </Aviso>
}

export default Notificacion
