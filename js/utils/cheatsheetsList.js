import {cheatsheets} from "../data/cheatsheets.js";

export default function cheatsheetsList() {
    const tarjetasCheatsheets = cheatsheets.map((cheatsheet) => {
        return `
        <a href="${cheatsheet.link}" class="tarjetaCheatsheet">
            <img class="iconoCheatsheet" src="${cheatsheet.icon}" alt="${cheatsheet.name}">
            <h3>${cheatsheet.name}</h3>
        </a>`
    }).join("")

    const contenedorCheatsheet = document.getElementById("contenedor-cheatsheet")
    if (contenedorCheatsheet !== null) {
        contenedorCheatsheet.innerHTML = tarjetasCheatsheets
    }
}
