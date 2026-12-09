import { productos } from "./datos.js";
import { favoritos } from "./favoritos.js";

export const grillaProductos = document.querySelector (".contenedor-cards")
export const buscador = document.querySelector("#buscador");
export const Total = document.querySelector (".Total")
export const sumaCantidad = document.querySelector (".sumaCantidad")

export function pintarProducto (array) {
    
            return   array.map(producto => 
                `<article class="card" data-id="${producto.id}">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <span class= "categoria"> ${producto.categoria} </span>
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>
                    <span class="precio">$${producto.precio.toLocaleString("es-AR")}</span>
                    <button class="btn" id="btnComprar" data-id="${producto.id}">Comprar</button>
                    <button class= "btnFavorito" data-id="${producto.id}"> ${favoritos.some((prod) => prod.id == producto.id)
                    ? "♥ En favoritos"
                    : "♡ Agregar a favoritos"}</button>
                </article>`).join("")             

}
 export function filtrarProductos(categoriaSeleccionada,textoBusqueda) {

    let productosFiltrados = productos.filter((producto) => {

        const coincideCategoria = categoriaSeleccionada === "Todos" ||
            producto.categoria === categoriaSeleccionada;

        const coincideNombre = producto.nombre.toLowerCase()
            .includes(textoBusqueda.toLowerCase());

        return coincideCategoria && coincideNombre;
    });

    if (productosFiltrados.length === 0) {
        grillaProductos.innerHTML = "<p>Sin resultados</p>";
    } else {
        grillaProductos.innerHTML = pintarProducto(productosFiltrados);
    }
}

const botonOscuro = document.querySelector(".btnOscuro")

if (localStorage.getItem("modoOscuro") === "activo") {
    document.body.classList.add("oscuro");
    botonOscuro.textContent = "☀️ Modo claro";
}

botonOscuro.addEventListener("click", () => {

    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        localStorage.setItem("modoOscuro", "activo");
        botonOscuro.textContent = "☀️ Modo claro";
    } else {
        localStorage.setItem("modoOscuro", "inactivo");
        botonOscuro.textContent = "🌙 Modo oscuro";
    }

})