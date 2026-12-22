const boton = document.getElementById("boton");
const caja = document.getElementById("texto");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", async function () {
    const texto = caja.value;
    if(texto.trim() === "") {
        resultado.textContent = "Por favor, escribe tu problema antes de enviar.";
        return;
    }
    resultado.textContent = "Escribiste: " + texto;
    const respuesta = await fetch("http://127.0.0.1:8000/clasificar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ texto: texto })
    });
    const datos = await respuesta.json();
    console.log(datos);
});