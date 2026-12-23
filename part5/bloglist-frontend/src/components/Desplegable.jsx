import { useState } from 'react'
import { useImperativeHandle } from 'react'

const Desplegable = (props) => {
    const [abierto, setAbierto] = useState(false)

    const ocultarCuandoAbierto = { display: abierto ? 'none' : '' }
    const mostrarCuandoAbierto = { display: abierto ? '' : 'none' }

    const abrirOCerrar = () => {
        setAbierto(!abierto)
    }
    useImperativeHandle(props.ref, () => {
        return { abrirOCerrar }
    })

    return (
        <div>
            <div style={ocultarCuandoAbierto}>
                <button onClick={abrirOCerrar}>{props.textoBoton}</button>
            </div>
            <div style={mostrarCuandoAbierto}>
                {props.children}
                <button onClick={abrirOCerrar}>cancelar</button>
            </div>
        </div>
    )
}

export default Desplegable