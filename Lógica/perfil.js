//Script responsável pelas informações do perfil

"use strict";

import { Publicacao } from "../Modelos/Publicacao.js";

/* IDs dos elementos do HTML */
const POSTS_PESSOAIS = "posts_pessoais";    
const NOME_PERFIL = "nome_perfil";
const IMG_PERFIL = "imagemPerfil";
const NUMERO_POSTS = "numero_posts";
const BTN_EDITAR_CONTA = "btn_editar_conta";
const DIALOG_EDITAR_CONTA = "dialog_editar_conta";
const FORM_EDITAR_CONTA = "form_editar_conta";
const TXT_EDITAR = "nome_utilizador";
const DIV_IMAGENS = "imagens_editar";
const SPAN_SEGUIDOS = "spn_seguidos";
const SPAN_SEGUIDORES = "spn_seguidores";

let imagemSelecionada;

document.addEventListener("DOMContentLoaded", function(){
    carregaPublicacoesFeed();
    carregaPerfilUtilizador();
    document.getElementById(BTN_EDITAR_CONTA).addEventListener("click", abrirDialogEditar)
    document.getElementById(FORM_EDITAR_CONTA).addEventListener("submit", editarConta);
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


        post.appendChild(titulo);
        post.appendChild(hr);
        post.appendChild(conteudo);
 

        feed.appendChild(post);
    }
}

//Função responsável por carregar o perfil do utilizador
function carregaPerfilUtilizador(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    
    //contagem dos seguidores e dos seguidos
    let seguidores_count = seguidores.filter(s => s.id_seguido == user_atual.id).length; 
    let seguidos_count = seguidores.filter(s => s.id_seguidor == user_atual.id).length;


    document.getElementById(NOME_PERFIL).textContent = user_atual.nome;
    document.getElementById(IMG_PERFIL).src = "../Imagens/ImagemPerfil/" + user_atual.foto + ".jpg"; //coloca a imagem no perfil
    document.getElementById(SPAN_SEGUIDORES).textContent = seguidores_count;
    document.getElementById(SPAN_SEGUIDOS).textContent = seguidos_count;

    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let publicacoes_pessoais = publicacoes.filter(p => p.id_utilizador == user_atual.id); //filtra as publicações através do utilizador atual
    document.getElementById(NUMERO_POSTS).textContent = "Posts: " + publicacoes_pessoais.length;
}

//Função responsável por abrir a dialog de editar o perfil
function abrirDialogEditar(){
    const dialog = document.getElementById(DIALOG_EDITAR_CONTA);
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //vai buscar o utilizador atual

    document.getElementById(TXT_EDITAR).value = user_atual.nome;

    const imagensDiv = document.getElementById(DIV_IMAGENS);
    imagensDiv.innerHTML = ""; // limpar imagens antigas

    for (let i = 1; i <= 11; i++) {
        const img = document.createElement("img");
        img.src = `../Imagens/ImagemPerfil/imagemPerfil${i}.jpg`;
        img.id = `imagemPerfil${i}`;
        img.classList.add("img_pfp");

        imagensDiv.appendChild(img);
    }

    const imagens = imagensDiv.querySelectorAll("img");

    imagens.forEach(img => {
        img.addEventListener("click", function () {
            imagens.forEach(i => i.classList.remove("selecionada"));
            img.classList.add("selecionada");
            imagemSelecionada = img.id;
        });

        // selecionar a imagem atual do utilizador
        if (img.id === user_atual.foto) {
            img.classList.add("selecionada");
            imagemSelecionada = img.id;
        }
    });

    dialog.showModal();
}

function editarConta(){
    let dialog = document.getElementById(DIALOG_EDITAR_CONTA);

    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar a lista de utilizadores ao localhost
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //vai buscar o utilizador atual

    let index = utilizadores.findIndex(u => u.id == user_atual.id);
    utilizadores[index].nome = document.getElementById(TXT_EDITAR).value;
    utilizadores[index].foto = imagemSelecionada;
    
    localStorage.setItem("utilizadores", JSON.stringify(utilizadores)); //guarda na lista de utilizadores
    localStorage.setItem("user_atual", JSON.stringify(utilizadores[index])); //define o utilizador com sessão iniciada
    
    dialog.close();
}