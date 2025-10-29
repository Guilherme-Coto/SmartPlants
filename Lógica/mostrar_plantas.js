import { Planta } from "../Modelos/Planta.js";

"use strict";

/* IDs dos elementos do HTML */
const LISTA_PLANTAS = "lista_plantas";

/* Eventos */

//Evento do carregamento da página
document.addEventListener("DOMContentLoaded", carregaPlantas);


function carregaPlantas(){
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    
    for(let i = 0; i < plantas.length; i++){
        const entradaLista = document.createElement("li");
        entradaLista.textContent = plantas[i].nome;
        document.getElementById(LISTA_PLANTAS).appendChild(entradaLista);
    }
}