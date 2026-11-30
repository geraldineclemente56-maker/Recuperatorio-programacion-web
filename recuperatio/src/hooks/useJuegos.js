import { useEffect, useState } from "react";
import { URL_JUEGOS } from "./config";

export function useJuegos() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarJuegos() {
      try {
        const respuesta = await fetch(URL_JUEGOS);

        if (!respuesta.ok) {
          throw new Error(`Error al cargar juegos (${respuesta.status})`);
        }

        const datos = await respuesta.json();
        setJuegos(datos);
        setError(null);
      } catch (err) {
        setJuegos([]);
        setError(err.message || "No se pudieron cargar los juegos");
      } finally {
        setCargando(false);
      }
    }

    cargarJuegos();
  }, []);

  return { juegos, cargando, error };
}