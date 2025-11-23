//Script responsável pela lógica de mostrar o perfil de um utilizador

"use strict";

/* IDs dos elementos do HTML */
const POSTS_PESSOAIS = "posts_pessoais";    
const NOME_PERFIL = "nome_perfil";
const IMG_PERFIL = "imagemPerfil";
const NUMERO_POSTS = "numero_posts";
const SPAN_SEGUIDOS = "spn_seguidos";
const SPAN_SEGUIDORES = "spn_seguidores";
const DIV_PLANTAS_OUTROS = "plantas_outros";

/* Eventos */ 
document.addEventListener("DOMContentLoaded", () => {
    carregaPerfilOutro();
});

//função que carrega o perfil do utilizador
function carregaPerfilOutro(){
    let id = JSON.parse(localStorage.getItem("perfil_pesquisado"));
    let utilizador = JSON.parse(localStorage.getItem("utilizadores")).find(u => u.id == id);
    document.getElementById(NOME_PERFIL).textContent = utilizador.nome;
    document.getElementById(IMG_PERFIL).src = "../Imagens/ImagemPerfil/" + utilizador.foto + ".jpg"; //coloca a imagem no perfil

    //carrega as publicações deste utilizador
    let publicacoes = JSON.parse(localStorage.getItem("publicacoes")).filter(p => p.id_utilizador == id);
    let feed = document.getElementById(POSTS_PESSOAIS);

    for(let i = 0; i < publicacoes.length;i++){
        const post = document.createElement("div");
        post.classList.add("post");

        const titulo = document.createElement("h4");
        titulo.textContent = publicacoes[i].titulo;
        const hr = document.createElement("hr");
        const conteudo = document.createElement("p");
        conteudo.textContent = publicacoes[i].conteudo;


        post.appendChild(titulo);
        post.appendChild(hr);
        post.appendChild(conteudo);
 

        feed.appendChild(post);
    }

    //vai buscar as plantas de outro
    let plantas_outros = carregaPlantasOutroUtilizador(id);
    const div_plantas = document.getElementById(DIV_PLANTAS_OUTROS);

    //vai percorrer as plantas do outro utilizador
    for(let i = 0; i < plantas_outros.length; i++){
        const div = document.createElement("div");
        div.classList.add("plantas_utilizador");
        const nome = document.createElement("p");
        nome.textContent = plantas_outros[i].nome;
        const img = document.createElement("img");
        img.src = `../Imagens/Plantas/${plantas_outros[i].foto}`;

        div.appendChild(nome);
        div.appendChild(img);
        div_plantas.appendChild(div);
    }

    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    
    //contagem dos seguidores e dos seguidos
    let seguidores_count = seguidores.filter(s => s.id_seguido == id).length; 
    let seguidos_count = seguidores.filter(s => s.id_seguidor == id).length;

    document.getElementById(SPAN_SEGUIDORES).textContent = seguidores_count;
    document.getElementById(SPAN_SEGUIDOS).textContent = seguidos_count;
    document.getElementById(NUMERO_POSTS).textContent = "Posts: " + publicacoes.length;
}

//função que carrega plantas de um determinado utilizador
function carregaPlantasOutroUtilizador(id){
    let plantas_utilizador = JSON.parse(localStorage.getItem("favoritos")).find(f => f.id_utilizador == id).plantas || [];
    return plantas_utilizador;
}