import { productos } from "./datos.js";
import { grillaProductos, buscador, Total, sumaCantidad, pintarProducto, filtrarProductos } from "./ui.js";
import { calcularTotal, cantidadTotal, mostrarCarrito, agregarAlCarrito } from "./carrito.js";
import { alternarFavorito } from "./favoritos.js";
import "./formulario.js";

let temporizador;
let categoriaSeleccionada = "Todos";
let textoBusqueda = "";

grillaProductos.innerHTML= pintarProducto (productos)

const main = document.querySelector ( ".main")

buscador.addEventListener("input", (e) => {

    clearTimeout(temporizador);

    temporizador = setTimeout(() => {

        textoBusqueda = e.target.value.trim();

        filtrarProductos(categoriaSeleccionada,textoBusqueda);

    }, 500);

});

main.addEventListener("click", (e)=>{
    const btnComprar = e.target.closest("#btnComprar")
    const btnFavorito = e.target.closest (".btnFavorito")
    const btnFiltro = e.target.closest (".btnFiltro")
    if (btnComprar) {
        agregarAlCarrito(btnComprar)
                
    }else if (btnFavorito) {
        alternarFavorito(btnFavorito)
    }else if (btnFiltro) {

    categoriaSeleccionada = btnFiltro.dataset.categoria;

    filtrarProductos(categoriaSeleccionada, textoBusqueda);
}

})

mostrarCarrito()
Total.textContent = calcularTotal().toLocaleString("es-AR")
sumaCantidad.textContent = cantidadTotal()






