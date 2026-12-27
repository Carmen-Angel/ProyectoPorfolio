export const iconoLuna = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-star" aria-hidden="true"><path d="M18 5h4"/><path d="M20 3v4"/><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`

export const iconoSol = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun preview-icon" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`

export const header = `
    <nav class="contenedor barra">
        <div class="logo">
            <a href="index.html">CAG</a>
        </div>
        <ul class="menu">
            <li><a href="./about.html">Sobre mí</a></li>
            <li><a href="./index.html#skill">Skills</a></li>
            <li><a href="./index.html#cheatsheet">Cheatsheets</a></li>
            <li><a href="./index.html#proyectos">Proyectos</a></li>
            <li><a href="./contacto.html">Contacto</a></li>
        </ul>
        <button type="button" class="btn-ClaroOscuro" aria-label="Activar modo oscuro">
            ${iconoLuna}
        </button>
        <button class="hamburguesa" aria-label="Abrir menú" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
        </button>
    </nav>`

export const footer = `
    &copy; Carmen Ángel Gómez <span class="corazon" aria-hidden="true">&hearts;</span> Aprendiz de Fullstack Developer`