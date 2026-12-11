import { useState } from "react"

export default function Contador(){
    // el valor, variable actualizadora, estado inicial 
    const [valor, setValor] = useState(0)

    //cuando uno hace click en un boton o toca una tecla o interacciona con la pc 
    // se dispara un evento
    function sumar(){
        setValor(valor +1)
    }

    function restar(){
        if (valor <= 0){
            return
        }else {

            setValor(valor -1)
        }

    }

    function reiniciar(){
      setValor(0)
        

    }
    return(
        <>
        hola
        <button onClick= {sumar }>sumar </button>


        <button onClick={restar}>restar </button>
        <button onClick={reiniciar}>reiniciar </button>
        
        valor: {valor}
        </>
    )
}