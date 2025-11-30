//Script que insere dados de inicio
import { Planta } from "../Modelos/Planta.js";
import { Publicacao } from "../Modelos/Publicacao.js";
import { Utilizador } from "../Modelos/Utilizador.js";
import { Seguidor } from "../Modelos/Seguidor.js";
import { Comentario } from "../Modelos/Comentario.js";
import { Like_Dislike } from "../Modelos/Like_Dislike.js";

let users_db = [];
let posts_db = [];
let comentarios_db = [];
let likes_db = [];
let seguidores_db = [];
let plantas_users_db = [];
let mensagens_pre_db = [];

document.addEventListener("DOMContentLoaded", function(){
    if(!localStorage.getItem("inicio")){
        carregaUtilizadoresIniciais();
        carregaPublicacoesIniciais();
        carregaComentariosIniciais();
        carregaLikesDislikesIniciais();
        carregaSeguidoresIniciais();
        carregaPlantasUtilizadores();
        carregaMensagensPre();
        localStorage.setItem("inicio", false);
    }
});

/* Funções que carregam contéudos dos ficheiros JSON */

//função assicrona que carrega os utilizadores do JSON 
async function carregaUtilizadoresJSON() {
  const resposta = await fetch('../Conteudos/utilizadores.json');
  users_db = await resposta.json();
}

//função assicrona que carrega as publicações do JSON
async function carregaPublicacoesJSON() {
    const resposta = await fetch('../Conteudos/posts.json');
    posts_db = await resposta.json();
}

//função assicrona que carrega os comentários do JSON
async function carregaComentariosJSON() {
    const resposta = await fetch('../Conteudos/comentarios.json');
    comentarios_db = await resposta.json();
}

//função assicrona que carrega os likes e dislikes do JSON
async function carregaLikesDislikesJSON() {
    const resposta = await fetch('../Conteudos/likes.json');
    likes_db = await resposta.json();
}

//função assicrona que carrega as relações de seguimento do JSON
async function carregaSeguidoresJSON(){
    const resposta = await fetch('../Conteudos/seguidos.json');
    seguidores_db = await resposta.json();
}

//função assicrona que carrega as plantas dos utilizadores do JSON
async function carregaPlantasUtilizadoresJSON(){
    const resposta = await fetch('../Conteudos/plantas_iniciais.json');
    plantas_users_db = await resposta.json();
}

//função assicrona que carrega uma série de mensagens pre-definidas do JSON
async function carregaMensagensPreJSON() {
    const resposta = await fetch('../Conteudos/mensagens_pre.json');
    mensagens_pre_db = await resposta.json();
}

/* Funções que adicionam contéudos ao localstorage */

//função assicrona que coloca os utilizadores dentro do localstorage
async function carregaUtilizadoresIniciais(){
    await carregaUtilizadoresJSON();
    
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || [];

    for(let i = 0; i < users_db.length; i++){
        let id = utilizadores.length > 0 ? utilizadores[utilizadores.length - 1].id + 1 : 0;
        const utilizador = new Utilizador(id, users_db[i].nome, users_db[i].email, users_db[i].password, users_db[i].foto);
        utilizadores.push(utilizador);
    }

    localStorage.setItem("utilizadores", JSON.stringify(utilizadores));
}

//função assicrona que coloca as publicações dentro do localstorage
async function carregaPublicacoesIniciais() {
    await carregaPublicacoesJSON();

    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")) || [];

    for(let i = 0; i < posts_db.length; i++){
        let id = publicacoes.length > 0 ? publicacoes[publicacoes.length - 1].id + 1 : 0;
        const publicacao = new Publicacao(id, posts_db[i].id_utilizador, posts_db[i].titulo, posts_db[i].conteudo, posts_db[i].tags);
        publicacoes.push(publicacao);        
    }

    localStorage.setItem("publicacoes", JSON.stringify(publicacoes));
}

//função assicrona que coloca os comentários dentro do localstorage
async function carregaComentariosIniciais() {
    await carregaComentariosJSON();

    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

    for(let i = 0; i < comentarios_db.length; i++){
        let id = comentarios.length > 0 ? comentarios[comentarios.length - 1].id + 1 : 0;
        const comentario = new Comentario(id, comentarios_db[i].id_utilizador, comentarios_db[i].id_publicacao, comentarios_db[i].conteudo);
        comentarios.push(comentario);
    }

    localStorage.setItem("comentarios", JSON.stringify(comentarios));
}

//função assicrona que coloca os likes e dislikes das publicações no localstorage
async function carregaLikesDislikesIniciais() {
    await carregaLikesDislikesJSON();
    
    let likes_dislikes = JSON.parse(localStorage.getItem("relacoes_like_dislike")) || [];

    for(let i = 0; i < likes_db.length; i++){
        let id = likes_db.length > 0 ? likes_db[likes_db.length - 1].id + 1 : 0;
        const like_dislike = new Like_Dislike(id, likes_db[i].id_utilizador, likes_db[i].id_publicacao, likes_db[i].like, likes_db[i].dislike);
        likes_dislikes.push(like_dislike);
    }

    localStorage.setItem("relacoes_like_dislike", JSON.stringify(likes_dislikes));
}

//função assicrona que coloca as relações dos seguidores no localstorage
async function carregaSeguidoresIniciais(){
    await carregaSeguidoresJSON();

    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];

    for(let i = 0; i < seguidores_db.length; i++){
        let id = seguidores.length > 0 ? seguidores[seguidores.length - 1].id + 1 : 0;
        const seguidor = new Seguidor(id, seguidores_db[i].id_seguido, seguidores_db[i].id_seguidor);
        seguidores.push(seguidor);
    }

    localStorage.setItem("seguidores", JSON.stringify(seguidores));
}

//função assicrona que coloca as plantas dos utilizadores no localstorage
async function carregaPlantasUtilizadores(){
    await carregaPlantasUtilizadoresJSON();

    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || []; //representa a lista de favoritos

    for(let i = 0; i < plantas_users_db.length; i++){
        let id = plantas.length > 0 ? plantas[plantas.length - 1].id + 1 : 0;
        const planta = new Planta(id, plantas_users_db[i].nome, plantas_users_db[i].especie, 100, plantas_users_db[i].foto, plantas_users_db[i].id_utilizador);
        plantas.push(planta);   


        let favorito_user = favoritos.find(f => f.id_utilizador == plantas_users_db[i].id_utilizador); //vai buscar a entrada
        if(!favorito_user){
            favoritos.push({"id_utilizador" : plantas_users_db[i].id_utilizador, "plantas": []}); //cria a nova entrada caso não exista
        }

        favoritos.find(f => f.id_utilizador == plantas_users_db[i].id_utilizador).plantas.push(planta);
    }

    localStorage.setItem("plantas", JSON.stringify(plantas));
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

//função assicrona que coloca as mensagens pré definidas no localstorage
async function carregaMensagensPre(){
    await carregaMensagensPreJSON();

    let mensagens_pre = JSON.parse(localStorage.getItem("mensagens_pre")) || [];

    for(let i = 0; i < mensagens_pre_db.length; i++){
        mensagens_pre.push(mensagens_pre_db[i]);
    }

    localStorage.setItem("mensagens_pre", JSON.stringify(mensagens_pre));

    localStorage.setItem("mensagem_enviada", false); //flag para saber se posso mandar mensagem ou não 
}