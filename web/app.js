const boton = document.getElementById("boton");
const caja = document.getElementById("texto");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function () {
    const texto = caja.value;
    resultado.textContent = "Escribiste: " + texto;
});