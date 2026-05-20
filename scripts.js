function normalizarRespuesta(valor){
  return valor.trim().toUpperCase();
}

function verificar(boton, respuestaCorrecta){
  const tarjeta = boton.closest(".tarjeta");
  const input = tarjeta.querySelector(".respuesta");
  const resultado = tarjeta.querySelector(".resultado");
  const valor = normalizarRespuesta(input.value);

  tarjeta.classList.remove("acierto", "error");
  resultado.classList.remove("correcto", "incorrecto");

  if(!valor){
    resultado.textContent = "Escribe A, B o C para responder.";
    resultado.classList.add("incorrecto");
    tarjeta.classList.add("error");
    input.focus();
    return;
  }

  if(valor === respuestaCorrecta){
    resultado.textContent = "Correcto";
    resultado.classList.add("correcto");
    tarjeta.classList.add("acierto");
  }else{
    resultado.textContent = "Incorrecto. Revisa las opciones e intenta de nuevo.";
    resultado.classList.add("incorrecto");
    tarjeta.classList.add("error");
  }
}

function prepararPreguntas(){
  const contenedor = document.querySelector("#contenedor-preguntas");

  if(!contenedor){
    return;
  }

  const preguntas = Array.from(contenedor.children);

  preguntas.forEach((pregunta) => {
    const titulo = pregunta.querySelector("h3");

    if(titulo){
      titulo.textContent = titulo.textContent.replace(/^\s*\d+\.\s*/, "");
    }
  });

  preguntas
    .sort(() => Math.random() - 0.5)
    .forEach((pregunta) => contenedor.appendChild(pregunta));

  contenedor.querySelectorAll(".respuesta").forEach((input) => {
    input.setAttribute("placeholder", "Escribe A, B o C");
    input.setAttribute("maxlength", "1");
    input.addEventListener("input", () => {
      input.value = normalizarRespuesta(input.value).replace(/[^ABC]/g, "");
    });
    input.addEventListener("keydown", (evento) => {
      if(evento.key === "Enter"){
        input.closest(".tarjeta").querySelector(".btn").click();
      }
    });
  });
}

const cartasClimaticas = [
  {
    texto: "Usar transporte público",
    respuesta: "ayuda",
    mensaje: "Correcto. Compartir transporte reduce emisiones por persona."
  },
  {
    texto: "Dejar luces encendidas todo el día",
    respuesta: "dana",
    mensaje: "Correcto. Gastar energía innecesaria aumenta el impacto ambiental."
  },
  {
    texto: "Separar residuos reciclables",
    respuesta: "ayuda",
    mensaje: "Correcto. Separar residuos facilita el reciclaje."
  },
  {
    texto: "Talar árboles sin reforestar",
    respuesta: "dana",
    mensaje: "Correcto. La deforestación reduce la absorción de CO2."
  },
  {
    texto: "Comprar productos locales",
    respuesta: "ayuda",
    mensaje: "Correcto. Puede reducir transporte y consumo innecesario."
  },
  {
    texto: "Usar combustibles fósiles en exceso",
    respuesta: "dana",
    mensaje: "Correcto. Su quema produce gases de efecto invernadero."
  }
];

let indiceJuego = 0;
let puntajeJuego = 0;

function actualizarCartaJuego(){
  const texto = document.querySelector("#texto-juego");
  const ronda = document.querySelector("#ronda-juego");
  const puntaje = document.querySelector("#puntaje-juego");
  const mensaje = document.querySelector("#mensaje-juego");
  const pista = document.querySelector("#pista-juego");
  const botones = document.querySelectorAll(".controles-juego button");

  if(!texto || !ronda || !puntaje || !mensaje){
    return;
  }

  const carta = cartasClimaticas[indiceJuego];
  texto.textContent = carta.texto;
  ronda.textContent = `${indiceJuego + 1}/${cartasClimaticas.length}`;
  puntaje.textContent = puntajeJuego;
  mensaje.textContent = "";

  if(pista){
    pista.textContent = "Piensa si esta acción reduce emisiones o las aumenta.";
  }

  botones.forEach((boton) => {
    boton.disabled = false;
  });
}

function responderJuego(respuestaUsuario){
  const mensaje = document.querySelector("#mensaje-juego");
  const puntaje = document.querySelector("#puntaje-juego");
  const botones = document.querySelectorAll(".controles-juego button");
  const carta = cartasClimaticas[indiceJuego];

  if(!mensaje || !puntaje || !carta){
    return;
  }

  botones.forEach((boton) => {
    boton.disabled = true;
  });

  if(respuestaUsuario === carta.respuesta){
    puntajeJuego += 1;
    puntaje.textContent = puntajeJuego;
    mensaje.textContent = carta.mensaje;
  }else{
    mensaje.textContent = "Casi. Revisa si esa acción reduce o aumenta el impacto climático.";
  }

  setTimeout(() => {
    indiceJuego += 1;

    if(indiceJuego >= cartasClimaticas.length){
      mensaje.textContent = `Juego terminado. Tu puntaje fue ${puntajeJuego}/${cartasClimaticas.length}.`;
      document.querySelector("#texto-juego").textContent = "Resultado final";
      document.querySelector("#pista-juego").textContent = "";
      document.querySelector("#ronda-juego").textContent = `${cartasClimaticas.length}/${cartasClimaticas.length}`;
      return;
    }

    actualizarCartaJuego();
  }, 900);
}

function reiniciarJuego(){
  indiceJuego = 0;
  puntajeJuego = 0;
  actualizarCartaJuego();
}

function prepararJuego(){
  const botones = document.querySelectorAll(".controles-juego button");

  if(!botones.length){
    return;
  }

  document.addEventListener("click", (evento) => {
    const botonRespuesta = evento.target.closest(".controles-juego button");
    const botonReiniciar = evento.target.closest("#reiniciar-juego");

    if(botonRespuesta){
      responderJuego(botonRespuesta.dataset.respuesta);
    }

    if(botonReiniciar){
      reiniciarJuego();
    }
  });

  actualizarCartaJuego();
}

function aplicarTema(tema){
  const boton = document.querySelector("#boton-tema");
  const esOscuro = tema === "oscuro";

  document.body.classList.toggle("tema-oscuro", esOscuro);

  if(boton){
    boton.textContent = esOscuro ? "Tema claro" : "Tema oscuro";
  }

  localStorage.setItem("tema-ambiental", tema);
}

function prepararTema(){
  const boton = document.querySelector("#boton-tema");
  const temaGuardado = localStorage.getItem("tema-ambiental") || "claro";

  aplicarTema(temaGuardado);

  if(boton){
    boton.addEventListener("click", () => {
      const nuevoTema = document.body.classList.contains("tema-oscuro") ? "claro" : "oscuro";
      aplicarTema(nuevoTema);
    });
  }
}

document.addEventListener("DOMContentLoaded", prepararPreguntas);
document.addEventListener("DOMContentLoaded", prepararJuego);
document.addEventListener("DOMContentLoaded", prepararTema);

window.verificar = verificar;
window.responderJuego = responderJuego;
window.reiniciarJuego = reiniciarJuego;
