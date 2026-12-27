export default function menu(){
    const hamburguesa = document.querySelector(".hamburguesa")
    const menuNav = document.querySelector(".menu")
    const enlaces = document.querySelectorAll(".menu a")

    function cerrarMenu() {
        menuNav.classList.remove("active")
        hamburguesa.classList.remove("active")
        actualizarAtributosCierre()
    }

    function actualizarAtributosCierre() {
        hamburguesa.setAttribute("aria-label", "Abrir menu")
        hamburguesa.setAttribute("aria-expanded", "false")
    }

    hamburguesa.addEventListener("click", () =>{
        menuNav.classList.add("animado")
        menuNav.classList.toggle("active")

        const menuAbierto = hamburguesa.classList.toggle("active")
        if (menuAbierto) {
            hamburguesa.setAttribute("aria-label", "Cerrar menu")
            hamburguesa.setAttribute("aria-expanded", "true")
        } else {
            actualizarAtributosCierre()
        }
    })

    enlaces.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            cerrarMenu()
        })
    })

    document.addEventListener("click", (evento) => {
        if (!menuNav.contains(evento.target) && !hamburguesa.contains(evento.target)) {
            cerrarMenu()
        }
    })

    const vistaMovil = window.matchMedia("(max-width: 600px)")

    vistaMovil.addEventListener("change", (evento) => {
        if (!evento.matches) {
            cerrarMenu()
            menuNav.classList.remove("animado")
        }
    })
}


