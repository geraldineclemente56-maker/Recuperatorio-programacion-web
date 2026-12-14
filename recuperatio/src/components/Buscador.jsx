import { useState } from "react"

const frutas = ["manzana", "pera", "naranja", "banana", "kiwi", "mango"]

export default function Buscador() {
  const [texto, setTexto] = useState("") //comillas por q es un string


  function manejarInput(event){
    setTexto(event.target.value)  
  }

  const frutasFiltradas = frutas.filter((fruta, index)=>{ 
     return fruta.toLowerCase().includes(texto.toLowerCase()) 
    }) 
  


  return(
    <>
    hola
    <input type="text" placeholder="Busca una fruta" onChange={manejarInput} value={texto}/>
    {frutasFiltradas.map((fruta, index) => {
      return <p>{fruta}</p>
    })}
    </>
  )
}
