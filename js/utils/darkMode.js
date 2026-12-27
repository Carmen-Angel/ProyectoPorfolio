import {iconoLuna, iconoSol} from '../templates/template.js'

export default function darkMode() {
    const btnClaroOscuro = document.querySelector(".btn-ClaroOscuro")
    const body = document.body

    function actualizarBoton(tema) {
        if (tema === "oscuro") {
            btnClaroOscuro.innerHTML = iconoSol
            btnClaroOscuro.setAttribute("aria-label", "Activar modo claro")
        } else {
            btnClaroOscuro.innerHTML = iconoLuna
            btnClaroOscuro.setAttribute("aria-label", "Activar modo oscuro")
        }
    }

    btnClaroOscuro.addEventListener("click", () => {
        const esModoOscuro = body.classList.toggle("dark-mode")

        if (esModoOscuro) {
            actualizarBoton("oscuro")
            localStorage.setItem("tema", "oscuro")
        } else {
            actualizarBoton("claro")
            localStorage.setItem("tema", "claro")
        }        
    })

    const temaGuardado = localStorage.getItem("tema")
    actualizarBoton(temaGuardado)
    if (temaGuardado === "oscuro") {
        body.classList.add("dark-mode")
    }
}