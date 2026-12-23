const Notificacion = ({ notificacion }) => {
    if (notificacion === null)
        return null
    return <div className={notificacion.type}>
        {notificacion.message}
    </div>
}

export default Notificacion 