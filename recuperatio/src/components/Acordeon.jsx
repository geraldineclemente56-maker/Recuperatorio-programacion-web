import { useState } from "react"


export default function Acordeon(props) {

     const [mostrar, setMostrar] = useState(false)

     function titulo(){

        setMostrar(mostrar)
     }
    
    return(
        <>
        <button onClick={titulo}>Titulo</button>
       
        <p>elemento a aparecer</p> 
        </>
        
    )
}



