import { productos } from "./datos.js";
import { guardarlocal, traerlocal, notificar } from "./helpers.js";
import { Total, sumaCantidad } from "./ui.js";

export let carrito = [];
const grillaCarrito = document.querySelector (".productodCarrito")
const seccionCarrito = document.querySelector (".carrito")

// Necesaria porque otro módulo no puede reasignar `carrito`; se reasigna acá
export function vaciarCarrito() {
    carrito = []
}

export function calcularTotal() {
  return carrito.reduce((acumulado, item) => acumulado + item.precio * item.cantidad, 0);
}
export function cantidadTotal() {
  return carrito.reduce((acumulado, item) => acumulado + item.cantidad, 0);
}

export function mostrarCarrito(){
    if (carrito.length == 0){
        grillaCarrito.innerHTML = `<p> Carrito vacio </p>` 
    } else {
        grillaCarrito.innerHTML= carrito.map(producto => 
                `  <span><strong>${producto.nombre}</strong></span> <button class="btnRestar" data-id="${producto.id}">-</button> 
                   <span>${producto.cantidad}</span> <button class="btnSuma" data-id="${producto.id}">+</button> 
                   <button class="btnEliminar" data-id="${producto.id}">Eliminar </button>
                   <span>${producto.precio.toLocaleString("es-AR")}</span> 
                   <span>${(producto.precio*producto.cantidad).toLocaleString("es-AR")}</span> <br>
                `).join("")
    }
}

export function agregarAlCarrito(btnComprar) {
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

carrito.push(...traerlocal("carrito")) 
console.log(carrito);