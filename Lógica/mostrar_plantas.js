import { Planta } from "../Modelos/Planta.js";

"use strict";

/* IDs dos elementos do HTML */
const LISTA_PLANTAS = "lista_plantas";
const DIALOG_ELIMINAR = "dialog_eliminar";

/* Eventos */

//Evento do carregamento da página
document.addEventListener("DOMContentLoaded", carregaPlantas);


//Função que carrega as plantas todas que estão guardadas no localstorage
function carregaPlantas(){
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    
    for(let i = 0; i < plantas.length; i++){
        //cria a div para a planta e adiciona a classe de estilo
        const entradaLista = document.createElement("div"); 
        entradaLista.classList.add("planta");

        //cria os elementos com as informações da planta
        const nomePlanta = document.createElement("span");
        nomePlanta.textContent = "Nome: " + plantas[i].nome;
        const especiePlanta = document.createElement("span");
        especiePlanta.textContent = "Espécie: " + plantas[i].especie;
        
        //cria a div dos botões
        const divBotoes = document.createElement("div");

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent="Eliminar";
        btnEliminar.addEventListener("click", function() {
            removerPlanta(i);
        });

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.addEventListener("click", function() {
            editarPlanta(i);
        });

        //adiciona os botões à div de botões
        divBotoes.appendChild(btnEliminar);
        divBotoes.appendChild(btnEditar);
        divBotoes.classList.add("grupo_botoes");

        //adiciona à div da planta
        entradaLista.appendChild(nomePlanta);
        entradaLista.appendChild(especiePlanta);
        entradaLista.appendChild(divBotoes);

        //adiciona à div principal
        document.getElementById(LISTA_PLANTAS).appendChild(entradaLista);
    }
}


//Função responsável por remover uma planta
function removerPlanta(id){
    console.log(id)
    //Vai buscar as plantas, caso não exista a lista de plantas cria uma nova
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    plantas.splice(id,1); //remove o id
    localStorage.setItem("plantas", JSON.stringify(plantas));

    location.reload(); //atualiza a página
}

function editarPlanta(id){

}

//Função que mostra uma dialog de confirmação para eliminar a planta
function mostrarDialogParaEliminar(id){
    
}