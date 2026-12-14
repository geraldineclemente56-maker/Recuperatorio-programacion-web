import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Login } from './components/Login'
import './App.css'
import { useEffect } from 'react'
import GrillaJuegos from './components/ GrillaJuegos'
import Contador from './components/Contador'
import Acordeon from './components/Acordeon'
import Buscador from './components/Buscador'
import Intregrador from './components/Intregrador'

function App() {
  const [count, setCount] = useState(0)
  const [usuarioLogueado, setUsuarioLogueado] = useState(null)
  

  function handleLogin(usuario) {
    setUsuarioLogueado(usuario)
  }

  function manejarClick() {
    setCount(count + 1 )
  }

  useEffect(() => {
    console.log("hola geral")
  },[])

  return (
    <>
    {
      /*
      <section id="center">
        {usuarioLogueado ? (
          <div>
            <h2>¡Bienvenido/a, {usuarioLogueado}!</h2>
            <button type="button" onClick={() => setUsuarioLogueado(null)}>
              Cerrar sesión
            </button>
          </div>
        ) : (
          <Login onLogin={handleLogin} />
        )}
      <GrillaJuegos />
        
      </section>
      */}
      <Contador/>
      <Acordeon/>
      <Buscador/>
      <Intregrador/>
    </>
  )
}

export default App
