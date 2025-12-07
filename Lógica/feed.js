//Script responsável pela lógica do feed

import { Comentario } from "../Modelos/Comentario.js";
import { Like_Dislike } from "../Modelos/Like_Dislike.js";

"use strict";

/* IDs dos elementos do HTML */
const DIV_POSTS = "post_wall";
const DIV_ESQUERDA = "esquerda";
const DIV_DIREITA = "direita";
const DIALOG_VER_POST = "dialog_verpost";
const TXT_COMENTARIO = "txt_comentario";
const CHECKBOX_TAGS = "tags_publicacao";
const SLC_ORDERBY = "slc_orderby";

let tags = [];
let ordem = "new";

/* Eventos */
document.addEventListener("DOMContentLoaded", function(){
    carregaFeed(tags,"new");
    inicializaCheckBoxs();
    
});

document.getElementById(SLC_ORDERBY).addEventListener("change", orderby);


//Função que carrega o feed do utilizador
function carregaFeed(tags_pesquisar, order){
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações

    console.log(tags_pesquisar);

    if(tags.length > 0){
        publicacoes = publicacoes.filter(p => tags_pesquisar.every(tag_p => p.tag.includes(tag_p)));
    }

    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes_outros = publicacoes.filter(p => p.id_utilizador != user_atual.id); //filtra as publicações para não mostrar as do próprio
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; //vai buscar a lista de utilizadores ao localhost
    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || []; //vai buscar os comentarios

    if(order == "new"){
        publicacoes_outros.sort((a, b) => b.data - a.data); //ordena por ordem 
    }
    else{
        publicacoes_outros.sort((a, b) => a.data - b.data); //ordena por ordem 
    }

    const div_esquerda = document.getElementById(DIV_ESQUERDA);
    const div_direita = document.getElementById(DIV_DIREITA);

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];

    //vai percorrer toda a lista das publicações filtradas
    for(let i = 0; i < publicacoes_outros.length; i++){
        const div = document.createElement("div");
        div.classList.add("post");

        const nome_utilizador = document.createElement("h4");
        nome_utilizador.classList.add("user");
        nome_utilizador.textContent = utilizadores.find(u => u.id == publicacoes_outros[i].id_utilizador).nome;

        const div_tags = document.createElement("div");
        div_tags.classList.add("tags"); // para CSS
        let tags = publicacoes_outros[i].tag || [];
        tags.sort();
        
        for(let j = 0; j < tags.length; j++){
            const span = document.createElement("span");
            span.classList.add("tag");
            span.textContent = tags[j];
            div_tags.appendChild(span);
        }

        const header_post = document.createElement("div");
        header_post.classList.add("header_post");
        header_post.appendChild(nome_utilizador);
        header_post.appendChild(div_tags);

        const titulo = document.createElement("h4");
        titulo.classList.add("titulo");
        titulo.textContent = publicacoes_outros[i].titulo;
        const div_texto = document.createElement("div");
        div_texto.classList.add("texto");
        const p_texto = document.createElement("p");
        p_texto.textContent = publicacoes_outros[i].conteudo;
        div_texto.appendChild(p_texto);
        const p_data = document.createElement("p");

        //Formataçã da data
        const data = new Date(publicacoes_outros[i].data);
        const dia = String(data.getDate()).padStart(2, "0");
        const mes = String(data.getMonth() + 1).padStart(2, "0");
        const ano = data.getFullYear();
        const hora = String(data.getHours()).padStart(2, "0");
        const minuto = String(data.getMinutes()).padStart(2, "0");
        const dataFormatada = `${dia}-${mes}-${ano} ${hora}:${minuto}`;

        p_data.textContent = dataFormatada;
        p_data.classList.add("data");

        const divBotoes = document.createElement("div");
        divBotoes.classList.add("btns");

        let count_like = relacoes_like_dislike.filter(rld => rld.id_publicacao == publicacoes_outros[i].id && rld.like).length;
        let count_dislike = relacoes_like_dislike.filter(rld => rld.id_publicacao == publicacoes_outros[i].id && rld.dislike).length;
        let count_comentario = comentarios.filter(c => c.id_publicacao == publicacoes_outros[i].id).length;
       

        const p = document.createElement("p");
        divBotoes.appendChild(p);


        if(relacoes_like_dislike.find(rld => rld.id_publicacao == publicacoes_outros[i].id && rld.like && rld.id_utilizador == user_atual.id)){
            p.innerHTML += `<button class="like_btn active"><img src="../Imagens/Icons/like_off.svg"></button> ${count_like}`;
        }
        else{
            p.innerHTML += `<button class="like_btn"><img src="../Imagens/Icons/like_off.svg"></button> ${count_like}`;
        }

        if(relacoes_like_dislike.find(rld => rld.id_publicacao == publicacoes_outros[i].id && rld.dislike && rld.id_utilizador == user_atual.id)){
            p.innerHTML += `<button class="dislike_btn active"><img src="../Imagens/Icons/dislike_off.svg"></button> ${count_dislike}`;
        }
        else{
            p.innerHTML += `<button class="dislike_btn"><img src="../Imagens/Icons/dislike_off.svg"></button> ${count_dislike}`;
        }

        p.innerHTML += `<button class="comentarios_btn"><img src="../Imagens/Icons/comentarios.svg"></button> ${count_comentario}`;


        p.querySelector(".like_btn").addEventListener("click", function(){
            like(publicacoes_outros[i].id);
        });
        p.querySelector(".dislike_btn").addEventListener("click", function(){
            dislike(publicacoes_outros[i].id);
        });
        p.querySelector(".comentarios_btn").addEventListener("click", function(){
            verComentarios(publicacoes_outros[i].id);
        });

        div.appendChild(header_post);
        div.appendChild(titulo);
        div.appendChild(div_texto);
        div.appendChild(divBotoes);
        div.appendChild(p_data);

        if(i % 2 == 0){
            div_esquerda.appendChild(div);
        } else {
            div_direita.appendChild(div);
        }
    }
}

//Função responsável por mostrar um dado post
function verComentarios(id){
    fechaDialogVerPost();

    const dialog = document.getElementById(DIALOG_VER_POST);
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || []; //vai buscar as publicações
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar a lista de utilizadores ao localhost

    let publicaco_atual = publicacoes.find(p => p.id == id); //encontra a publicação atual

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
        const user = utilizadores.find(u => u.id == comentarios_post[i].id_utilizador);

        const divComentario = document.createElement("div");
        divComentario.classList.add("comentario");
        const spanUser = document.createElement("span");
        spanUser.textContent = user.nome;
        const imgUser = document.createElement("img");
        imgUser.src = "../Imagens/ImagemPerfil/" + user.foto + ".jpg";
        const comentario = document.createElement("p");
        comentario.textContent = comentarios_post[i].conteudo;

        divComentario.appendChild(spanUser);
        divComentario.appendChild(comentario);
        divComentarios.appendChild(divComentario);
    }

    const txtComentario = document.createElement("input");
    txtComentario.type = "text";
    txtComentario.id = TXT_COMENTARIO;
    const btnEnviarComentario = document.createElement("button");
    btnEnviarComentario.textContent = "Enviar comentário";
    btnEnviarComentario.addEventListener("click", function(){
        enviarComentario(publicaco_atual.id)
    });
    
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

    fechaDialogVerPost();
    destroiFeed();
    carregaFeed(tags, ordem);
    verComentarios(id_post);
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

//Função que destrói feed 
function destroiFeed(){
    const esquerda = document.getElementById(DIV_ESQUERDA);
    const direita = document.getElementById(DIV_DIREITA);

    let ultimoFilho = esquerda.lastElementChild;
    while(ultimoFilho){
        esquerda.removeChild(ultimoFilho);
        ultimoFilho = esquerda.lastElementChild;
    }
    
    ultimoFilho = direita.lastElementChild;
    while(ultimoFilho){
        direita.removeChild(ultimoFilho);
        ultimoFilho = direita.lastElementChild;
    }
}

//Função que dá like
function like(id_post){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes"));

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let index = relacoes_like_dislike.findIndex(rld => rld.id_utilizador == user_atual.id && rld.id_publicacao == id_post);

    if(index != -1){
        if(relacoes_like_dislike[index].like == false){
            relacoes_like_dislike[index].like = true;
            relacoes_like_dislike[index].dislike = false;
        }
        else{
            relacoes_like_dislike[index].like = false;
        }
    }
    else{
        let id = publicacoes.length > 0 ? publicacoes[publicacoes.length - 1].id + 1 : 0;
        let nova_relacao = new Like_Dislike(id, user_atual.id, id_post, true, false);
        relacoes_like_dislike.push(nova_relacao);
    }

    localStorage.setItem("relacoes_like_dislike", JSON.stringify(relacoes_like_dislike));

    destroiFeed();
    carregaFeed(tags, ordem);
}

//Função que dá like
function dislike(id_post){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes"));

    let relacoes_like_dislike = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];
    let index = relacoes_like_dislike.findIndex(rld => rld.id_utilizador == user_atual.id && rld.id_publicacao == id_post);

    console.log(index);

    if(index != -1){
        if(relacoes_like_dislike[index].dislike == false){
            relacoes_like_dislike[index].dislike = true;
            relacoes_like_dislike[index].like = false;
        }
        else{
            relacoes_like_dislike[index].dislike = false;
        }
    }
    else{
        let id = publicacoes.length > 0 ? publicacoes[publicacoes.length - 1].id + 1 : 0;
        let nova_relacao = new Like_Dislike(id, user_atual.id, id_post, false, true);
        relacoes_like_dislike.push(nova_relacao);
    }

    localStorage.setItem("relacoes_like_dislike", JSON.stringify(relacoes_like_dislike));

    destroiFeed();
    carregaFeed(tags, ordem);
}

//Atribui eventos de change na checkbox
function inicializaCheckBoxs(){
    let checkboxs = document.getElementById(CHECKBOX_TAGS).querySelectorAll("input");

    for(let i = 0; i < checkboxs.length; i++){
        checkboxs[i].addEventListener("change", filtra);
    }
}

//Filtra as publicações por tag
function filtra(){
    let checkboxs = document.getElementById(CHECKBOX_TAGS).querySelectorAll("input");
    tags = [];

    for(let i = 0; i < checkboxs.length; i++){
        if(checkboxs[i].checked){
            tags.push(checkboxs[i].value);
        }
    }

    destroiFeed();
    carregaFeed(tags, ordem);
}

//Ordena por mais recentes ou antigas
function orderby(){
    const selectElement = document.getElementById(SLC_ORDERBY);
    ordem = selectElement.value
    destroiFeed();
    carregaFeed(tags, ordem);
}