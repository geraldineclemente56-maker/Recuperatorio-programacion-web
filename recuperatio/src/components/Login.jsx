import { useEffect, useRef, useState } from "react";
import { validarLogin } from "../auth";
import "./login.css";

export function Login({ onLogin }) {
  const usuarioRef = useRef(null);
  const claveRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    usuarioRef.current?.focus();
  }, []);

  function handleIngresar() {
    const usuario = usuarioRef.current?.value ?? "";
    const clave = claveRef.current?.value ?? "";

    if (validarLogin(usuario, clave)) {
      setError("");
      onLogin(usuario);
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  }

  return (
    <div className="login-container">
      <h2>Iniciar sesión</h2>

      <label htmlFor="usuario">Usuario</label>
      <input id="usuario" type="text" ref={usuarioRef} />

      <label htmlFor="clave">Contraseña</label>
      <input id="clave" type="password" ref={claveRef} />

      <button type="button" onClick={handleIngresar}>
        Ingresar
      </button>

      {error && <p className="login-error">{error}</p>}
    </div>
  );
}