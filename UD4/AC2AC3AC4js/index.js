// --- EJERCICIO C2: Clic y mouseover ---
const boton = document.getElementById("btn-cambiar");
const texto = document.getElementById("texto");
const caja = document.getElementById("caja-raton");

function cambiarCosas() {
  document.body.classList.toggle("activo");
  texto.textContent = "Has pulsado el botón";
}

boton.addEventListener("click", cambiarCosas);

function pasarRaton() {
  caja.textContent = "Has pasado el ratón por encima";
  caja.style.borderColor = "#e0c080";
}

caja.addEventListener("mouseover", pasarRaton);


// --- EJERCICIO C3: Menú hamburguesa ---
const btnHamburguesa = document.querySelector(".btn-hamburguesa");
const menu = document.querySelector(".menu");

function abrirMenu() {
  menu.classList.toggle("abierto");
}

btnHamburguesa.addEventListener("click", abrirMenu);


// --- EJERCICIO C4: Acordeón preguntas frecuentes ---
const preguntas = document.querySelectorAll("details");

preguntas.forEach(function (pregunta) {
  pregunta.addEventListener("toggle", function () {
    if (pregunta.open) {
      preguntas.forEach(function (otra) {
        if (otra !== pregunta) {
          otra.removeAttribute("open");
        }
      });
    }
  });
});