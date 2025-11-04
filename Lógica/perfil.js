//Script responsável pelas informações do perfil

"use strict";

import { Publicacao } from "../Modelos/Publicacao.js";

/* IDs dos elementos do HTML */
const POSTS_PESSOAIS = "posts_pessoais";    
const NOME_PERFIL = "nome_perfil";
const IMG_PERFIL = "imagemPerfil";
const NUMERO_POSTS = "numero_posts";


document.addEventListener("DOMContentLoaded", function(){
    carregaPublicacoesFeed();
    carregaPerfilUtilizador();
});

//Função que carrega as publicações no feed pessoal
function carregaPublicacoesFeed(){
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes_pessoais = publicacoes.filter(p => p.id_utilizador == user_atual.id); //filtra as publicações através do utilizador atual
    
    let feed = document.getElementById(POSTS_PESSOAIS);

    for(let i = 0; i < publicacoes_pessoais.length;i++){
        const post = document.createElement("div");
        post.classList.add("post");

        const titulo = document.createElement("h4");
        titulo.textContent = publicacoes_pessoais[i].titulo;
        const hr = document.createElement("hr");
        const conteudo = document.createElement("p");
        conteudo.textContent = publicacoes_pessoais[i].conteudo;
        const btnVerPost = document.createElement("button");
        btnVerPost.textContent = "Ver Post"

        post.appendChild(titulo);
        post.appendChild(hr);
        post.appendChild(conteudo);
        post.appendChild(btnVerPost);

        feed.appendChild(post);
    }
}


function carregaPerfilUtilizador(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    
    document.getElementById(NOME_PERFIL).textContent = user_atual.nome;
    document.getElementById(IMG_PERFIL).src = "../Imagens/ImagemPerfil/" + user_atual.foto + ".jpg"; //coloca a imagem no perfil
    
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let publicacoes_pessoais = publicacoes.filter(p => p.id_utilizador == user_atual.id); //filtra as publicações através do utilizador atual
    document.getElementById(NUMERO_POSTS).textContent = "Posts: " + publicacoes_pessoais.length;
}