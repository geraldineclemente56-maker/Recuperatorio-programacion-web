import GrillaJuegos from "./ GrillaJuegos"


export default function TarjetaJuego(props) {
  const {juego} = props
  
  return (
    <div>
         <h2>{juego.titulo}</h2>


        <p>el juego es de {juego.genero}</p>
        <p> salio el año {juego.anio}</p>
        <p>tiene {juego.puntaje} de puntaje</p>
        <p>{juego.disponible}</p>
        {juego.disponible === true ? <p style={{color: "green"}}>Disponible</p> : <p style={{color: "red"}}>Sin Stock</p>}


    </div>
  )
}
  