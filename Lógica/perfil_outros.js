//Script responsável pela lógica de mostrar o perfil de um utilizador
import { Dica } from "../Modelos/Dica.js";



"use strict";

/* IDs dos elementos do HTML */
const POSTS_PESSOAIS = "posts_pessoais";    
const NOME_PERFIL = "nome_perfil";
const IMG_PERFIL = "imagemPerfil";
const NUMERO_POSTS = "numero_posts";
const SPAN_SEGUIDOS = "spn_seguidos";
const SPAN_SEGUIDORES = "spn_seguidores";
const DIV_PLANTAS_OUTROS = "plantas_outros";
const DIALOG_IDEIAS = "dialog_dicas";
const TXT_DICA = "txt_dica";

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
    console.log(plantas_outros);
    const div_plantas = document.getElementById(DIV_PLANTAS_OUTROS);

    //vai percorrer as plantas do outro utilizador
    for(let i = 0; i < plantas_outros.length; i++){
        const div = document.createElement("div");
        div.classList.add("plantas_utilizador");
        const nome = document.createElement("p");
        nome.textContent = plantas_outros[i].nome;
        const img = document.createElement("img");
        img.src = `../Imagens/Plantas/${plantas_outros[i].foto}`;
        const btnIdeias = document.createElement("button");
        btnIdeias.textContent = "Dicas";
        btnIdeias.addEventListener("click", function(){
            carregaDicas(plantas_outros[i].id);
        });

        div.appendChild(nome);
        div.appendChild(img);
        div.appendChild(btnIdeias);
        div_plantas.appendChild(div);
    }

    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    
    //contagem dos seguidores e dos seguidos
    let seguidores_count = seguidores.filter(s => s.id_seguido == id).length; 
    let seguidos_count = seguidores.filter(s => s.id_seguidor == id).length;

    document.getElementById(SPAN_SEGUIDORES).textContent = seguidores_count;
    document.getElementById(SPAN_SEGUIDOS).textContent = seguidos_count;
    document.getElementById(NUMERO_POSTS).textContent = "Publicações: " + publicacoes.length;
}

//função que carrega plantas de um determinado utilizador
function carregaPlantasOutroUtilizador(id){
    let plantas_utilizador = JSON.parse(localStorage.getItem("favoritos")).find(f => f.id_utilizador == id);
    return plantas_utilizador ? plantas_utilizador.plantas : [];
}

//função que carrega as dicas
function carregaDicas(id){
    descarregaDicas();

    const dicas_planta = (JSON.parse(localStorage.getItem("dicas")) || []).filter(d => d.id_planta == id); //vai buscar as dicas desta planta
    const planta = JSON.parse(localStorage.getItem("plantas")).find(p => p.id == id); //vai buscar a planta associada a estas dicas
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores")); //vai buscar os utilizadores

    const dialog_dicas = document.getElementById(DIALOG_IDEIAS);
    const divInfosPlanta = document.createElement("div");

    const planta_p = document.createElement("p");
    const especie_p = document.createElement("p");
    planta_p.textContent = planta.nome;
    especie_p.textContent = planta.especie;

    divInfosPlanta.appendChild(planta_p);
    divInfosPlanta.appendChild(especie_p);

    const divDicas = document.createElement("div");
    
    for(let i = 0; i < dicas_planta.length; i++){
        const divDica = document.createElement("div");
        const nome_utilizador = document.createElement("p");
        nome_utilizador.textContent = utilizadores.find(u => u.id == dicas_planta[i].id_utilizador).nome;
        const conteudo = document.createElement("p");
        conteudo.textContent = dicas_planta[i].conteudo;

        divDica.appendChild(nome_utilizador);
        divDica.appendChild(conteudo);
        divDicas.appendChild(divDica);
    }

    const input = document.createElement("input");
    input.id = TXT_DICA;
    const button = document.createElement("button");
    button.textContent = "Enviar";
    button.addEventListener("click", function(){
        adicionarDica(id);
    });

    dialog_dicas.appendChild(divInfosPlanta);
    dialog_dicas.appendChild(divDicas);
    dialog_dicas.appendChild(input);
    dialog_dicas.appendChild(button);
    dialog_dicas.showModal();
}

//função que fecha a dialog das dicas
function descarregaDicas(){
    const dialog = document.getElementById(DIALOG_IDEIAS);   
    let ultimoFilho = dialog.lastElementChild;

    while(ultimoFilho){
        dialog.removeChild(ultimoFilho);
        ultimoFilho = dialog.lastElementChild;
    }

    dialog.close();
}

//função que adiciona uma "dica" às plantas
function adicionarDica(id_planta){
    const dicas = JSON.parse(localStorage.getItem("dicas")) || []

    const user_atual = JSON.parse(localStorage.getItem("user_atual"));
    const texto = document.getElementById(TXT_DICA).value;

    const id = dicas.length > 0 ? dicas[dicas.length - 1].id + 1 : 0;
    const dica = new Dica(id, user_atual.id, id_planta, texto);
    dicas.push(dica);

    localStorage.setItem("dicas", JSON.stringify(dicas));

    carregaDicas(id_planta);
}