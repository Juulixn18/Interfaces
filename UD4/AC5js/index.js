// --- CARRUSEL ---
const imagenes = ["foto1.jpg", "foto2.jpg", "foto3.jpg"];
let indiceActual = 0;
const visor = document.querySelector(".carrusel img");

document.getElementById("btn-siguiente").addEventListener("click", function () {
  indiceActual = (indiceActual + 1) % imagenes.length;
  visor.src = imagenes[indiceActual];
});

document.getElementById("btn-anterior").addEventListener("click", function () {
  indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
  visor.src = imagenes[indiceActual];
});

// --- PESTAÑAS ---
function abrirPestana(id) {
  // Ocultamos las dos cajas
  document.getElementById("info").style.display = "none";
  document.getElementById("opiniones").style.display = "none";

  // Mostramos solo la que nos piden
  document.getElementById(id).style.display = "block";
}