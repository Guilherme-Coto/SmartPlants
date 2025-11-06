//Script responsável pela lógica do feed

import { Comentario } from "../Modelos/Comentario.js";

"use strict";

/* IDs dos elementos do HTML */
const DIV_POSTS = "post_wall";
const DIV_ESQUERDA = "esquerda";
const DIV_DIREITA = "direita";
const DIALOG_VER_POST = "dialog_verpost";
const TXT_COMENTARIO = "txt_comentario";

/* Eventos */
document.addEventListener("DOMContentLoaded", carregaFeed);

//Função que carrega o feed do utilizador
function carregaFeed(){
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes_outros = publicacoes.filter(p => p.id_utilizador != user_atual.id); //filtra as publicações para não mostrar as do próprio
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; //vai buscar a lista de utilizadores ao localhost

    const div_esquerda = document.getElementById(DIV_ESQUERDA);
    const div_direita = document.getElementById(DIV_DIREITA);

    //vai percorrer toda a lista das publicações filtradas
    for(let i = 0; i < publicacoes_outros.length; i++){
        console.log("ola")
        //cria a div de um post
        const div = document.createElement("div");
        div.classList.add("post");
        const nome_utilizador = document.createElement("h4");
        nome_utilizador.classList.add("user");
        nome_utilizador.textContent = utilizadores.find(u => u.id == publicacoes_outros[i].id_utilizador).nome; //atribui o nome do utilizador
        const titulo = document.createElement("h4");
        titulo.classList.add("titulo");
        titulo.textContent = publicacoes_outros[i].titulo;
        const div_texto = document.createElement("div");
        div_texto.classList.add("texto");
        const p_texto = document.createElement("p");
        p_texto.textContent = publicacoes_outros[i].conteudo;
        div_texto.appendChild(p_texto); //adiciona o texto à div do texto

        const divBotoes = document.createElement("div");
        divBotoes.classList.add("btns");
        
        //estrutura dos botões no post
        divBotoes.innerHTML = `<p><button class="like_btn"><img src="../Imagens/Icons/like_off.svg"></button>121
                                <button class="dislike_btn"> <img src="../Imagens/Icons/dislike_off.svg"></button>18 
                                <button class="comentarios_btn"> <img src="../Imagens/Icons/comentarios.svg"></button>12</p>
                                <p><button class="verPost_btn">Ver Post</button>`
        
        divBotoes.querySelector(".verPost_btn").addEventListener("click", function(){
            verPost(publicacoes_outros[i].id);
        });

        //adiciona os elementos à div post
        div.appendChild(nome_utilizador);
        div.appendChild(titulo);
        div.appendChild(div_texto)
        div.appendChild(divBotoes);

        if(i % 2 == 0){
            div_esquerda.appendChild(div);
        }
        else{
            div_direita.appendChild(div);
        }
    }
}

//Função responsável por mostrar um dado post
function verPost(id){
    console.log(id);
    
    const dialog = document.getElementById(DIALOG_VER_POST);
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar a lista de utilizadores ao localhost

    let publicaco_atual = publicacoes.find(p => p.id = id); //encontra a publicação atual

    const divPost = document.createElement("div");

    const user = document.createElement("p");
    user.textContent = utilizadores.find(u => u.id == publicaco_atual.id_utilizador).nome; //atribui o nome do utilizador
    const titulo = document.createElement("p");
    titulo.textContent = publicaco_atual.titulo;
    const conteudo = document.createElement("p");
    conteudo.textContent = publicaco_atual.conteudo;

    //estrutura de mostrar o post
    divPost.appendChild(user);
    divPost.appendChild(titulo);
    divPost.appendChild(conteudo);

    const divComentarios = document.createElement("div");

    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios
    //vai buscar os comentários deste post
    let comentarios_post = comentarios.filter(c => c.id_publicacao == publicaco_atual.id);

    for(let i = 0; i < comentarios_post.length; i++){
        
    }

    const txtComentario = document.createElement("input");
    txtComentario.type = "text";
    txtComentario.id = TXT_COMENTARIO;
    const btnEnviarComentario = document.createElement("button");
    btnEnviarComentario.textContent = "Enviar comentário";
    btnEnviarComentario.addEventListener("click", function(){
        enviarComentario(publicaco_atual.id)
    })
    s
    //botão de fechar
    const btnFechar = document.createElement("button");
    btnFechar.textContent = "Voltar";
    btnFechar.addEventListener("click", fechaDialogVerPost);

    divComentarios.appendChild(txtComentario);
    divComentarios.appendChild(btnEnviarComentario);
    divComentarios.appendChild(btnFechar);

    dialog.appendChild(divPost);
    dialog.appendChild(divComentarios);
    dialog.showModal();
}

//Função responsável por enviar comentário
function enviarComentario(id_post){
    let texto = document.getElementById(TXT_COMENTARIO).value;
    
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios
    let id = comentarios.length > 0 ? comentarios[comentarios.length - 1].id + 1 : 0; //cálculo do id

    let comentario = new Comentario(id, user_atual.id, id_post, texto);
    comentarios.push(comentario); //adiciona o novo comentário à lista
    localStorage.setItem("comentarios", JSON.stringify(comentarios)); //salva no localstorage
}

//Função que fecha a dialog
function fechaDialogVerPost(){
    const dialog = document.getElementById(DIALOG_VER_POST);
    let ultimoFilho = dialog.lastElementChild;

    while(ultimoFilho){
        dialog.removeChild(ultimoFilho);
        ultimoFilho = dialog.lastElementChild;
    }
    dialog.close();
}