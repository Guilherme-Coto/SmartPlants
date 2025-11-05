//Script responsável pela lógica de adicionar publicações

"use strict";

import { Publicacao } from "../Modelos/Publicacao.js";

/* IDs dos elementos do HTML */
const FORM_PUBLICACAO = "form_publicacao";
const TITULO_PUBLICACAO = "titulo_publicacao"
const CONTEUDO_PUBLICACAO = "conteudo_publicacao";

/* Eventos */

//Só adiciona o evento caso exista um form para adicionar uma publicação
if(document.getElementById(FORM_PUBLICACAO)){
    document.getElementById(FORM_PUBLICACAO).addEventListener("submit", adicionarPublicacao);
}


//Função que adiciona uma publicação de um determinado utilizador
function adicionarPublicacao(){
    event.preventDefault();

    let titulo  = document.getElementById(TITULO_PUBLICACAO).value;
    let conteudo = document.getElementById(CONTEUDO_PUBLICACAO).value;

    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações ao localstorage
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada

    let id = publicacoes.length > 0 ? publicacoes[publicacoes.length - 1].id + 1 : 0;

    let publicacao = new Publicacao(id, user_atual.id, titulo, conteudo);

    publicacoes.push(publicacao);
    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));

    window.location.href = "../Paginas/social_perfil_pessoal.html";
}
