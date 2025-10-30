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
        //cria a div para a planta e adiciona a classe de estilo
        const entradaLista = document.createElement("div"); 
        entradaLista.classList.add("planta");

        //cria os elementos com as informações da planta
        const nomePlanta = document.createElement("span");
        nomePlanta.textContent = "Nome: " + plantas[i].nome;
        const especiePlanta = document.createElement("span");
        especiePlanta.textContent = "Espécie: " + plantas[i].especie;
        
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent="eliminar";
        btnEliminar.addEventListener("click", function() {
            removerPlanta(i);
        });

        //adiciona à div da planta
        entradaLista.appendChild(nomePlanta);
        entradaLista.appendChild(especiePlanta);
        entradaLista.appendChild(btnEliminar);

        //adiciona à div principal
        document.getElementById(LISTA_PLANTAS).appendChild(entradaLista);
    }
}

function removerPlanta(id){
    console.log(id)
    //Vai buscar as plantas, caso não exista a lista de plantas cria uma nova
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    plantas.splice(id,id);
    localStorage.setItem("plantas", JSON.stringify(plantas));
}