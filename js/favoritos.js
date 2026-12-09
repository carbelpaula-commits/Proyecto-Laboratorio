import { productos } from "./datos.js";
import { guardarlocal, traerlocal, notificar } from "./helpers.js";

export let favoritos = [];
favoritos = traerlocal ("favoritos")
export function alternarFavorito(btnFavorito) {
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
}