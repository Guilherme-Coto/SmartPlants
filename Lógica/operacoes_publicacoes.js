//Script responsável pela lógica das publicações

"use strict";

import { Publicacao } from "../Modelos/Publicacao.js";

/* IDs dos elementos do HTML */
const FORM_PUBLICACAO = "form_publicacao";
const TITULO_PUBLICACAO = "titulo_publicacao"
const CONTEUDO_PUBLICACAO = "conteudo_publicacao";

const POSTS_PESSOAIS = "feed";    

/* Eventos */

//Só adiciona o evento caso exista um form para adicionar uma publicação
if(document.getElementById(FORM_PUBLICACAO)){
    document.getElementById(FORM_PUBLICACAO).addEventListener("submit", adicionarPublicacao);
}

//Só faz este evento caso esteja na página de perfil
if(document.getElementById(POSTS_PESSOAIS)){
    document.addEventListener("DOMContentLoaded", carregaPublicacoesFeed);
}

//Função que adiciona uma publicação de um determinado utilizador
function adicionarPublicacao(){
    event.preventDefault();

    let titulo  = document.getElementById(TITULO_PUBLICACAO).value;
    let conteudo = document.getElementById(CONTEUDO_PUBLICACAO).value;

    let user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let publicacao = new Publicacao(0, user_atual.id, titulo, conteudo);

    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || [];
    publicacoes.push(publicacao);
    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));

    window.location.href = "../Paginas/social_perfil_pessoal.html";
}

//Função que carrega as publicações no feed pessoal
function carregaPublicacoesFeed(){
    console.log("ola")

    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes_pessoais = publicacoes.filter(p => p.id_utilizador = user_atual.id); //filtra as publicações através do utilizador atual
    
    let feed = document.getElementById(POSTS_PESSOAIS);

    for(let i = 0; i <= publicacoes_pessoais.length;i++){
        const post = document.createElement("div");
        post.classList.add("post");

        const titulo = document.createElement("h4");
        titulo.textContent = publicacoes_pessoais[i].titulo;
        const hr = document.createElement("hr");
        const conteudo = document.createElement("p");
        conteudo.textContent = publicacoes_pessoais[i].conteudo;
        const btnVerPost = document.createElement("button");

        post.appendChild(titulo);
        post.appendChild(hr);
        post.appendChild(conteudo);
        post.appendChild(btnVerPost);

        feed.appendChild(post);
    }
}