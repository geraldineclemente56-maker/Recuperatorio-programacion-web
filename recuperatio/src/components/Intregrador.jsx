import { useState } from "react"
  
export default function Intregrador(){
  const [texto, setTexto] = useState("")
  const [lista, setLista] = useState([])

  function manejarInput(event){
    setTexto (event.target.value)
  }

  function agregarItem(){
    
    if (texto.trim() === "") return;

    // Creamos un nuevo array con el spread operator (...) en lugar de usar .push()
    setLista((listaAnterior) => [...listaAnterior, texto]);
    setTexto("");
  }

  



    return(
    <div>
        <input type="text" placeholder="agregar elemento" onChange={manejarInput} value={texto}/>
 
        <button onClick={agregarItem}>Agregar elemento</button>
        <ul>

        {lista.length > 0 ? lista.map((elementoLista) =>(
            <li>{elementoLista}</li>
        )) : "cargando..."}
        
        </ul>
    </div>



    )
}