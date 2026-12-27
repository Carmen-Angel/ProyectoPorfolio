import {skills} from "../data/skills.js";

export default function skillsList() {
    
    const skillDominadas = skills.filter(skill => skill.state === "dominada")

    const tarjetasSkills = skillDominadas.map((skill) => {
        const etiquetasSkills = skill.tags.map((tag) => `<span>${tag}</span>`).join("")

        return `
        <div class="tarjetaSkill">
            <img class="iconoSkill" src="${skill.icon}" alt="${skill.name}">
            <h3>${skill.name}</h3>
            <p class="nivelSkill">${skill.level}</p>
            <p>${skill.description}</p>
            <div class="tags">
                ${etiquetasSkills}
            </div>
        </div>`
    }).join("")

    const contenedorSkill = document.getElementById("contenedor-skill")
    if (contenedorSkill !== null) {
        contenedorSkill.innerHTML = tarjetasSkills
    }
}