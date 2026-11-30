export function buscarPorTitulo(juegos, texto) {
  const textoLimpio = texto.trim().toLowerCase();
  if (!textoLimpio) return [...juegos];
  return juegos.filter((juego) =>
    juego.titulo.toLowerCase().includes(textoLimpio)
  );
}

export function filtrarPorGenero(juegos, genero) {
  if (genero === "Todos") return [...juegos];
  return juegos.filter((juego) => juego.genero === genero);
}

export function buscarPorId(juegos, id) {
  return juegos.find((juego) => juego.id === id);
 
}


export function hayNoDisponibles(juegos) {
  return juegos.some((juego) => juego.disponible === false);
}

export function todosConPuntajeMinimo(juegos, minimo) {
  return juegos.every((juego) => juego.puntaje >= minimo);
}

export function obtenerGeneros(juegos) {
  const generos = [];
  for (const juego of juegos) {
    if (!generos.includes(juego.genero)) {
      generos.push(juego.genero);
    }
  }
  return generos;
}

export function formatearJuego({ titulo, año }) {
  return `${titulo} (${año})`;
}


const juegosDePrueba = [
  { id: 1, titulo: "Zelda", genero: "Aventura" },
  { id: 2, titulo: "Mario Kart", genero: "Carreras" },
  { id: 3, titulo: "Celeste", genero: "Plataformas" }
];


console.log("Por título:", buscarPorTitulo(juegosDePrueba, "zelda"));
console.log("Por género:", filtrarPorGenero(juegosDePrueba, "Todos"));
console.log("Por ID:", buscarPorId(juegosDePrueba, 3));