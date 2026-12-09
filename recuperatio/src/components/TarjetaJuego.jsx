import GrillaJuegos from "./ GrillaJuegos"

export default function TarjetaJuego() {

  return (
    <div>
        <h3></h3>
         <h2>{juego.titulo}</h2>


        <p>el juego es de{juego.genero}</p>
        <p> salio el año {juego.anio}</p>
        <p>tiene {juego.puntaje} de puntaje</p>
        <p>{juego.disponible}</p>
    </div>
  )
}
