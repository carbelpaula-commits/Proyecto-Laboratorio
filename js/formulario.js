import { guardarlocal, notificar } from "./helpers.js";
import { carrito, mostrarCarrito, calcularTotal, cantidadTotal, vaciarCarrito } from "./carrito.js";
import { Total, sumaCantidad } from "./ui.js";

const formulario = document.querySelector("#formCompra");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.querySelector("#nombre");
    const email = document.querySelector("#email");
    const telefono = document.querySelector("#telefono");
    const direccion = document.querySelector("#direccion");

    const errores = formulario.querySelectorAll(".error");

    errores.forEach(error => error.textContent = "");

    let valido = true;

    // Validar nombre
    if (nombre.value.trim() === "") {
        errores[0].textContent = "Ingrese su nombre";
        valido = false;
    }

    // Validar email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        errores[1].textContent = "Ingrese un email válido";
        valido = false;
    }

    // Validar teléfono
    if (!/^\d{7,15}$/.test(telefono.value.trim())) {
        errores[2].textContent = "Ingrese un teléfono válido";
        valido = false;
    }

    // Validar dirección
    if (direccion.value.trim() === "") {
        errores[3].textContent = "Ingrese su dirección";
        valido = false;
    }

    if (!valido) {
        return;
    }

    if (carrito.length === 0) {
        notificar("El carrito está vacío");
        return;
    }

    // Confirmar compra
     vaciarCarrito();

    mostrarCarrito();

    Total.textContent = calcularTotal().toLocaleString("es-AR");

    sumaCantidad.textContent = cantidadTotal();

    guardarlocal("carrito", carrito);

    formulario.reset();

    notificar("¡Compra realizada con éxito! 🛍️");

});
