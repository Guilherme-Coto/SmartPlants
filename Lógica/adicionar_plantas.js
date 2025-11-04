
import { Planta } from "../Modelos/Planta.js";

"use strict";

/* IDs dos elementos do HTML */
const NOME_FORM = "adicionar_planta_form"
const NOME_PLANTA = "nome_planta";
const ESPECIE_PLANTA = "especie_planta";
const DIALOG_ADICIONAR = "dialog_adicionar";

let plantas = [];

/* Eventos */
document.addEventListener("DOMContentLoaded", configuracoesInicias);
document.getElementById(NOME_FORM).addEventListener("submit",mostrarDialogConfirmacao);


//Algoritmo para ordenar os dados do ficheiro JSON
function compareStrings(a, b) {

  a = a.toLowerCase();
  b = b.toLowerCase();

  return (a < b) ? -1 : (a > b) ? 1 : 0;
}

//função assicrona que carrega as plantas do JSON 
async function carregarPlantas() {
  const resposta = await fetch('/../plantas.json');
  plantas = await resposta.json();
  console.log('Plantas carregadas:', plantas);
}

async function configuracoesInicias(){
    await carregarPlantas(); //espera que as plantas sejam carregadas
    
    //ordena as plantas do ficheiro JSON
    plantas.sort(function(a, b) {
        return compareStrings(a["especie"], b["especie"]);
    })

    let select_especies = document.getElementById(ESPECIE_PLANTA);

    for(let i = 0; i < plantas.length; i++){
        const option = document.createElement("option");
        option.value = plantas[i]["especie"];
        option.textContent = plantas[i]["especie"];

        select_especies.appendChild(option);
    }
}

//Função que adiciona uma planta
function adicionarPlanta(){
    event.preventDefault();

    let nome = document.getElementById(NOME_PLANTA).value;
    let especie = document.getElementById(ESPECIE_PLANTA).value;


    //Vai buscar as plantas, caso não exista a lista de plantas cria uma nova
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    let id = plantas.length > 0 ? plantas[plantas.length - 1].id + 1 : 0;

    let planta = new Planta(id, nome,especie, 100,100,100,100,"foto");


    plantas.push(planta);

    //Guarda as plantas
    localStorage.setItem("plantas", JSON.stringify(plantas));

    window.location.href = "meu_jardim.html";  
}



/* Estas funções estão relacionadas com a dialog box */

function mostrarDialogConfirmacao(){
    event.preventDefault()

    let dialog_adicionar = document.getElementById(DIALOG_ADICIONAR);
    let especie = document.getElementById(ESPECIE_PLANTA).value;

    const textoSpan = document.createElement("span");
    textoSpan.textContent = "Deseja adicionar a planta " + especie + "?";
    
    const divBotoes = document.createElement("div");
    divBotoes.classList.add("botoes_dialog");

    const buttonYes = document.createElement("button");
    buttonYes.addEventListener("click", adicionarPlanta);
    buttonYes.textContent = "Adicionar";
    const buttonNo = document.createElement("button");
    buttonNo.addEventListener("click", negar);
    buttonNo.textContent = "Fechar";

    dialog_adicionar.appendChild(textoSpan);
    divBotoes.appendChild(buttonYes);
    divBotoes.appendChild(buttonNo);
    dialog_adicionar.appendChild(divBotoes);

    dialog_adicionar.showModal();
}

//fecha a dialog box
function negar(){
    let dialog_adicionar = document.getElementById(DIALOG_ADICIONAR);
    let ultimoFilho = dialog_adicionar.lastElementChild;

    while(ultimoFilho){
        dialog_adicionar.removeChild(ultimoFilho);
        ultimoFilho = dialog_adicionar.lastElementChild;
    }

    dialog_adicionar.closeModal()
}