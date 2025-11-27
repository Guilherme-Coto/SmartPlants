//Script responsável pela lógica de pesquisar o utilizador

"use strict";

import { Seguidor } from "../Modelos/Seguidor.js";

/* IDs dos elementos do HTML */
const PESQUISA_UTILIZADOR = "pesquisa_utilizador";
const SECTION_UTILIZADORES = "section_utilizadores";

/* Eventos */ 
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById(PESQUISA_UTILIZADOR).addEventListener("keyup", pesquisaUtilizador);
});


//Função que mostra os utilizadores
function mostraUtilizadores(utilizadores_pesquisar){
    retiraUtilizadores();

    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada

    const section_utilizadores = document.getElementById(SECTION_UTILIZADORES);
    
    for(let i = 0; i < utilizadores_pesquisar.length; i++){
        if(user_atual.id != utilizadores_pesquisar[i].id){
            const div_utilizador = document.createElement("div");
            div_utilizador.addEventListener("click", function(){
                entrarPerfilOutro(utilizadores_pesquisar[i].id); //evento para mostrar outro perfil   
            })
            const div_clickavel = document.createElement("div");
            div_utilizador.classList.add("utilizador_pesquisa");
            const nome = document.createElement("span");
            nome.textContent = utilizadores_pesquisar[i].nome;
            const img = document.createElement("img");
            img.src = "../Imagens/ImagemPerfil/" + utilizadores_pesquisar[i].foto + ".jpg";
            const btnSeguir = document.createElement("button");
            btnSeguir.classList.add("btnSeguir")

            
            if(seguidores.find(s => s.id_seguido == utilizadores_pesquisar[i].id && s.id_seguidor == user_atual.id)){
                btnSeguir.textContent = "Deixar de seguir";
                
                //evento de parar de seguir utilizador
                btnSeguir.addEventListener("click", function() { 
                    deixaDeSeguirUtilizador(utilizadores_pesquisar[i].id)
                });
            }
            else{
                console.log("Ainda não segue:", utilizadores_pesquisar[i].nome);
                btnSeguir.textContent = "Seguir";
                //evento de seguir utilizador
                btnSeguir.addEventListener("click", function(){ 
                    segueUtilizador(utilizadores_pesquisar[i].id);
                });
            }

            div_clickavel.appendChild(img);
            div_clickavel.appendChild(nome);
            div_utilizador.appendChild(div_clickavel);
            div_utilizador.appendChild(btnSeguir);
            section_utilizadores.appendChild(div_utilizador);
        }
    }
    
}

//Função que pesquisa o utilizador
function pesquisaUtilizador(){
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores"));
    let nome_pesquisar = document.getElementById(PESQUISA_UTILIZADOR).value;

    if(nome_pesquisar == ""){
        retiraUtilizadores();
    }
    else{
        const filtrado = utilizadores.filter(u => {
            const matchNome = u.nome.toLowerCase().includes(nome_pesquisar.toLowerCase());
            return matchNome;
        });
        mostraUtilizadores(filtrado); //chama a função de mostrar utilizadores
    }
}

//Função que retira os utilizadores da pesquisa
function retiraUtilizadores(){
    let section_utilizadores = document.getElementById(SECTION_UTILIZADORES);

    let ultimoFilho = section_utilizadores.lastElementChild;
    while(ultimoFilho){
        section_utilizadores.removeChild(ultimoFilho);
        ultimoFilho = section_utilizadores.lastElementChild;
    }
}

//Função que faz o utilizador atual seguir o outro
function segueUtilizador(id_seguido){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];

    let id = seguidores.length > 0 ? seguidores[seguidores.length - 1].id + 1 : 0;
    let seguidor = new Seguidor(id, id_seguido, user_atual.id);
    seguidores.push(seguidor);
    localStorage.setItem("seguidores", JSON.stringify(seguidores)); //guarda no localstorage

    pesquisaUtilizador();
}

//Função que faz o utilizador parar de seguir o outro
function deixaDeSeguirUtilizador(id_seguido){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    seguidores = seguidores.filter(s => !(s.id_seguido == id_seguido && s.id_seguidor == user_atual.id));
    localStorage.setItem("seguidores", JSON.stringify(seguidores)); //guarda no localstorage

    pesquisaUtilizador();
}

//Função que abre o perfil de outro utilizador
function entrarPerfilOutro(id){
    localStorage.setItem("perfil_pesquisado", id);
    window.location.href = "../Paginas/social_perfil_outros.html";
}