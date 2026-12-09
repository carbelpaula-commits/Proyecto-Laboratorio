 export function guardarlocal (clave,valor){
   try {
        localStorage.setItem (clave,JSON.stringify(valor))  
   } catch (error) {
        console.error("No se pudo guardar", error)
   }

}
 export function traerlocal (clave){ 
    let local = []
    try {
        local = JSON.parse(localStorage.getItem (clave)) || []
    } catch (error) {
        console.error("Dato no recuperado", error)
        local = []

    } return local 
}
export function notificar(mensaje) {
    const aviso = document.createElement("div");

    aviso.classList.add("notificacion");
    aviso.textContent = mensaje;

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 3000);
}