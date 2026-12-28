import {header, footer} from './templates/template.js'

import menu from './utils/menu.js'

import darkMode from './utils/darkMode.js'

import skillsList from './utils/skillsList.js'

import cheatsheetsList from './utils/cheatsheetsList.js'

const cabecera = document.getElementById('cabecera')
const piePagina = document.getElementById('pie-pagina')

cabecera.innerHTML = header
menu()
darkMode()

piePagina.innerHTML = footer

skillsList()

cheatsheetsList()


