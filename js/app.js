import { productos } from "./datos.js";

function guardarlocal (clave,valor){
   try {
        localStorage.setItem (clave,JSON.stringify(valor))  
   } catch (error) {
        console.error("No se pudo guardar", error)
   }

}
function traerlocal (clave){ 
    let local = []
    try {
        local = JSON.parse(localStorage.getItem (clave)) || []
    } catch (error) {
        console.error("Dato no recuperado", error)
        local = []

    } return local 
}
function pintarProducto (array) {
    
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
function filtrarProductos() {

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

let carrito = [];
let favoritos = [];
const grillaProductos = document.querySelector (".contenedor-cards")
const buscador = document.querySelector("#buscador");
let temporizador;
let categoriaSeleccionada = "Todos";
let textoBusqueda = "";
favoritos = traerlocal ("favoritos")
grillaProductos.innerHTML= pintarProducto (productos)
const grillaCarrito = document.querySelector (".productodCarrito")
const seccionCarrito = document.querySelector (".carrito")
const main = document.querySelector ( ".main")
const Total = document.querySelector (".Total")
const sumaCantidad = document.querySelector (".sumaCantidad")
buscador.addEventListener("input", (e) => {

    clearTimeout(temporizador);

    temporizador = setTimeout(() => {

        textoBusqueda = e.target.value.trim();

        filtrarProductos();

    }, 500);

});

main.addEventListener("click", (e)=>{
    const btnComprar = e.target.closest("#btnComprar")
    const btnFavorito = e.target.closest (".btnFavorito")
    const btnFiltro = e.target.closest (".btnFiltro")
    if (btnComprar) {
        const id = parseInt(btnComprar.dataset.id) 
        const prodExiste = carrito.find((prod) => prod.id == id);

        if (prodExiste) {
            prodExiste.cantidad++;
            

        } else {
            const producto = productos.find((p) => p.id == id);
            carrito.push({ ...producto, cantidad: 1 });

        }
        guardarlocal("carrito",carrito)
        console.log(carrito)
        notificar("Producto agregado al carrito 🛒")
        mostrarCarrito()
        Total.textContent = calcularTotal().toLocaleString("es-AR")
        sumaCantidad.textContent = cantidadTotal()
                
    }else if (btnFavorito) {
        const id = parseInt(btnFavorito.dataset.id) 
        const prodExiste = favoritos.find((prod) => prod.id == id)
        notificar ("Producto agregado en favorito")

        if  (prodExiste){
            favoritos = favoritos.filter((prod) => prod.id != id);
            notificar("Producto eliminado de favoritos ♡ ");
            btnFavorito.textContent = "♡ Agregar a favoritos";

        } else {
            const producto = productos.find((p) => p.id == id);
            favoritos.push({ ...producto})  
            notificar ("Producto agregado en favorito ♥ ")
            btnFavorito.textContent = " ♥ En favoritos"

        }
        guardarlocal("favoritos", favoritos)
    }else if (btnFiltro) {

    categoriaSeleccionada = btnFiltro.dataset.categoria;

    filtrarProductos();
}

})

function mostrarCarrito(){
    if (carrito.length == 0){
        grillaCarrito.innerHTML = `<p> Carrito vacio </p>` 
        document.getElementsByClassName("btnFinalizar")[0].disabled = true
    } else {
        document.getElementsByClassName("btnFinalizar")[0].disabled = false
        grillaCarrito.innerHTML= carrito.map(producto => 
                `  <span><strong>${producto.nombre}</strong></span> <button class="btnRestar" data-id="${producto.id}">-</button> 
                   <span>${producto.cantidad}</span> <button class="btnSuma" data-id="${producto.id}">+</button> 
                   <button class="btnEliminar" data-id="${producto.id}">Eliminar </button>
                   <span>${producto.precio.toLocaleString("es-AR")}</span> 
                   <span>${(producto.precio*producto.cantidad).toLocaleString("es-AR")}</span> <br>
                `).join("")
    }
}

seccionCarrito.addEventListener ("click", (e)=>{
     const btnRestar = e.target.closest(".btnRestar")
     const btnSuma = e.target.closest(".btnSuma")
     const btnEliminar = e.target.closest(".btnEliminar")
     const btnVaciar = e.target.closest (".btnVaciar")

    if  (btnRestar){
        const id = parseInt(btnRestar.dataset.id)
        const producto=carrito.find ((p) => p.id == id)
        producto.cantidad--
        mostrarCarrito()
        Total.textContent = calcularTotal().toLocaleString("es-AR")
        sumaCantidad.textContent = cantidadTotal()
        guardarlocal("carrito",carrito)

        if (producto.cantidad <= 0) {
            const elim = carrito.findIndex((i) => i.id == id);
            carrito.splice(elim, 1);
            mostrarCarrito ()
            Total.textContent = calcularTotal()
            sumaCantidad.textContent = cantidadTotal() 
            guardarlocal("carrito",carrito)
            
            
        }
    } else if (btnSuma){
        const id = parseInt(btnSuma.dataset.id)
        const producto=carrito.find ((p) => p.id == id)
        producto.cantidad++
        mostrarCarrito()
        Total.textContent = calcularTotal().toLocaleString("es-AR")
        sumaCantidad.textContent = cantidadTotal()
        guardarlocal("carrito",carrito)

    } else if (btnEliminar){
        const id = parseInt(btnEliminar.dataset.id)
        const elim = carrito.findIndex((i) => i.id == id);
        carrito.splice(elim, 1);
        mostrarCarrito ()
        Total.textContent = calcularTotal()
        sumaCantidad.textContent = cantidadTotal()
        guardarlocal("carrito",carrito)

    }

     else if (btnVaciar){
        carrito = []
        mostrarCarrito()
        Total.textContent = calcularTotal()
        sumaCantidad.textContent = cantidadTotal()
        guardarlocal("carrito",carrito)
    }
})

function calcularTotal() {
  return carrito.reduce((acumulado, item) => acumulado + item.precio * item.cantidad, 0);
}
function cantidadTotal() {
  return carrito.reduce((acumulado, item) => acumulado + item.cantidad, 0);
}
carrito.push(...traerlocal("carrito")) 
console.log(carrito);

mostrarCarrito()
Total.textContent = calcularTotal().toLocaleString("es-AR")
sumaCantidad.textContent = cantidadTotal()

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

function notificar(mensaje) {
    const aviso = document.createElement("div");

    aviso.classList.add("notificacion");
    aviso.textContent = mensaje;

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 3000);
}

function mostrar (e, mostrar) {
    e.preventDefault()
    const titulo = document.querySelector (".titulo")
    if (mostrar == "fa"){
        titulo.textContent = "Mis Favoritos"
        grillaProductos.innerHTML= favoritos.map(producto => 
                `<article class="card" data-id="${producto.id}">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>
                    <span class="precio">$ ${producto.precio.toLocaleString("es-AR")}</span>
                    <button class="btn" id="btnComprar" data-id="${producto.id}">Comprar</button>
                </article>`).join("")
    } else {
        titulo.textContent = " Mis Productos"
        grillaProductos.innerHTML= productos.map(producto => 
                `<article class="card" data-id="${producto.id}">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>
                    <span class="precio">$${producto.precio.toLocaleString("es-AR")}</span>
                    <button class="btn" id="btnComprar" data-id="${producto.id}">Comprar</button>
                    <button class= "btnFavorito" data-id="${producto.id}"> ${favoritos.some((prod) => prod.id == producto.id)
                    ? "♥ En favoritos"
                    : "♡ Agregar a favoritos"}</button>
                </article>`).join("")


    }
}
document.getElementById ("fa").addEventListener ("click", e => mostrar(e,"fa"))
document.getElementById ("pro").addEventListener ("click", e => mostrar(e, ""))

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
    carrito = [];

    mostrarCarrito();

    Total.textContent = calcularTotal().toLocaleString("es-AR");

    sumaCantidad.textContent = cantidadTotal();

    guardarlocal("carrito", carrito);

    formulario.reset();

    notificar("¡Compra realizada con éxito! 🛍️");

});

