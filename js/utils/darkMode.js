import {iconoLuna, iconoSol} from '../templates/template.js'

export default function darkMode() {
    const btnClaroOscuro = document.querySelector(".btn-ClaroOscuro")
    const body = document.body

    btnClaroOscuro.addEventListener("click", () => {
        const esModoOscuro = body.classList.toggle("dark-mode")

        if (esModoOscuro) {
            btnClaroOscuro.innerHTML = iconoSol
            btnClaroOscuro.setAttribute("aria-label", "Activar modo claro")
        } else {
            btnClaroOscuro.innerHTML = iconoLuna
            btnClaroOscuro.setAttribute("aria-label", "Activar modo oscuro")
        }
    })
}