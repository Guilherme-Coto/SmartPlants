
import { Planta } from "../Modelos/Planta.js";

"use strict";

/* IDs dos elementos do HTML */
const NOME_FORM = "adicionar_planta_form"
const NOME_PLANTA = "nome_planta";
const ESPECIE_PLANTA = "especie_planta";

/* Eventos */
document.getElementById(NOME_FORM).addEventListener("submit",adicionarPlanta);


function adicionarPlanta(){
    let nome = document.getElementById(NOME_PLANTA).value;
    let especie = document.getElementById(ESPECIE_PLANTA).value;

    let planta = new Planta(0, nome,especie, 100,100,100,"foto");


    
}