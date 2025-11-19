import { Planta } from "../Modelos/Planta.js";

"use strict";

/* IDs dos elementos do HTML */
const DIALOG_ADICIONAR = "dialog_adicionar";
const TXT_NOME = "txt_nome";

let plantas_db = [];

/* Eventos */
document.addEventListener("DOMContentLoaded", function(){
    configuracoesInicias(plantas_db);
});

document.getElementById("search-input").addEventListener("input", filtrar);
document.getElementById("filter-rega").addEventListener("change", filtrar);
document.querySelectorAll(".filter-local").forEach(cb => cb.addEventListener("change", filtrar));

//Algoritmo para ordenar os dados do ficheiro JSON
function compareStrings(a, b) {

  a = a.toLowerCase();
  b = b.toLowerCase();

  return (a < b) ? -1 : (a > b) ? 1 : 0;
}

//função assicrona que carrega as plantas do JSON 
async function carregarPlantas() {
  const resposta = await fetch('../Conteudos/plantas.json');
  plantas_db = await resposta.json();
}

async function configuracoesInicias(lista){
    await carregarPlantas(); //espera que as plantas sejam carregadas
    mostrarPlantas(plantas_db);
}

function mostrarPlantas(lista){
    //ordena as plantas do ficheiro JSON
    plantas_db.sort(function(a, b) {
        return compareStrings(a["especie"], b["especie"]);
    })

    const div = document.getElementById("plant-list");

    //remove os elementos anteriores
    let ultimoFilho = div.lastElementChild;

    while(ultimoFilho){
        div.removeChild(ultimoFilho);
        ultimoFilho = div.lastElementChild;
    }

    lista.forEach(p => {
        const divPlanta = document.createElement("div");
        divPlanta.classList.add("plant-card");
        const img = document.createElement("img");
        img.src = "../Imagens/Plantas/" + p.imagem;
        const titulo = document.createElement("h4");
        titulo.textContent = p.especie;
        const regaP = document.createElement("p");
        regaP.textContent = "Rega: " + p.tempo_rega;
        const regaL = document.createElement("p");
        regaL.textContent = "Local: " + p.local;

        divPlanta.appendChild(img);
        divPlanta.appendChild(titulo);
        divPlanta.appendChild(regaP);
        divPlanta.appendChild(regaL);

        divPlanta.innerHTML += `
            <button class="btn-add">
                <i class="fa-solid fa-plus"></i> Adicionar
            </button>`;

        divPlanta.querySelector(".btn-add").addEventListener("click", function(){
            mostrarDialogConfirmacao(p.especie);
        });

        div.append(divPlanta);
    });
}


//Função que adiciona uma planta
function adicionarPlanta(especie){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada

    //Vai buscar as plantas, caso não exista a lista de plantas cria uma nova
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    let id = plantas.length > 0 ? plantas[plantas.length - 1].id + 1 : 0;

    let nome = document.getElementById(TXT_NOME).value;
    let foto = plantas_db.find(p => p.especie == especie).imagem;

    let planta = new Planta(id, nome,especie, 100,100,100,100,foto,user_atual.id);
    plantas.push(planta);

    //Guarda as plantas
    localStorage.setItem("plantas", JSON.stringify(plantas));

    window.location.href = "meu_jardim.html";  
}



/* Estas funções estão relacionadas com a dialog box */
function mostrarDialogConfirmacao(especie){
    event.preventDefault()

    let dialog_adicionar = document.getElementById(DIALOG_ADICIONAR);

    const lblNome = document.createElement("label");
    lblNome.textContent = "Nome: "
    const txtNome = document.createElement("input");
    txtNome.type = "text";
    txtNome.id = TXT_NOME;

    const textoSpan = document.createElement("span");
    textoSpan.textContent = "Deseja adicionar a planta " + especie + "?";

    const divBotoes = document.createElement("div");
    divBotoes.classList.add("botoes_dialog");

    const buttonYes = document.createElement("button");
    buttonYes.addEventListener("click", function() {
        adicionarPlanta(especie);
    });
    buttonYes.textContent = "Adicionar";
    buttonYes.classList = "btn_add";
    const buttonNo = document.createElement("button");
    buttonNo.addEventListener("click", negar);
    buttonNo.textContent = "Fechar";
    buttonNo.classList = "btn_cancel";
    
    dialog_adicionar.appendChild(lblNome);
    dialog_adicionar.appendChild(txtNome);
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

    dialog_adicionar.close()
}

function filtrar() {
    const pesquisa = document.getElementById("search-input").value.toLowerCase();
    const locais = [...document.querySelectorAll(".filter-local:checked")].map(e => e.value);
    const rega = document.getElementById("filter-rega").value;

    const filtrado = plantas_db.filter(p => {
        const matchNome = p.especie.toLowerCase().includes(pesquisa);
        const matchLocal = locais.length === 0 || locais.includes(p.local);
        const matchRega = rega === "" || p.tempo_rega.includes(rega);
        return matchNome && matchLocal && matchRega;
    });

    mostrarPlantas(filtrado);
}
