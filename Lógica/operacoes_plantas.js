
import { Planta } from "../Modelos/Planta.js";

"use strict";

/* IDs dos elementos do HTML */
const NOME_FORM = "adicionar_planta_form"
const NOME_PLANTA = "nome_planta";
const ESPECIE_PLANTA = "especie_planta";

let plantas = [];

/* Eventos */
document.addEventListener("DOMContentLoaded", configuracoesInicias);
document.getElementById(NOME_FORM).addEventListener("submit",adicionarPlanta);



//função assicrona que carrega as plantas do JSON 
async function carregarPlantas() {
  const resposta = await fetch('../plantas.json');
  plantas = await resposta.json();
  console.log('Plantas carregadas:', plantas);
}

async function configuracoesInicias(){
    await carregarPlantas();
    
    let select_especies = document.getElementById(ESPECIE_PLANTA);

    for(let i = 0; i < plantas.length; i++){
        const option = document.createElement("option");
        option.value = plantas[i]["especie"];
        option.textContent = plantas[i]["especie"];

        select_especies.appendChild(option);
    }
}

function adicionarPlanta(){
    event.preventDefault();

    let nome = document.getElementById(NOME_PLANTA).value;
    let especie = document.getElementById(ESPECIE_PLANTA).value;

    let planta = new Planta(0, nome,especie, 100,100,100,100,"foto");

    //Vai buscar as plantas, caso não exista a lista de plantas cria uma nova
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];

    plantas.push(planta);

    //Guarda as plantas
    localStorage.setItem("plantas", JSON.stringify(plantas));

    window.location.href = "meu_jardim.html";  
}