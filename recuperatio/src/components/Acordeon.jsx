import { useState } from "react"


export default function Acordeon(props) {

     const [mostrar, setMostrar] = useState(false)

     function mostrarTitulo(){

        setMostrar(!mostrar)
     }
     
    
    return(
        <>
        <button onClick={mostrarTitulo}>Titulo</button>
         {mostrar === false ? "<" : ">"};
        <p>elemento a aparecer</p> 
        </>
        
    )
}



