//Este script gere as lógicas das mensagens

"use strict";

import { Mensagem } from "../Modelos/Mensagem.js";

/* IDs dos elementos do HTML */
const LISTA_MENSAGENS = "lista_pessoas";
const BTN_ENVIAR = "enviar";
const TXT_MENSAGEM = "mensagem_input";
const MENSAGENS_ENVIADAS = "mensagens_enviadas";

/* Eventos */
document.addEventListener("DOMContentLoaded", function() {
    carregarUtilizadoresMensagens();
});

//carrega os utilizadores com mensagens
function carregarUtilizadoresMensagens(){    
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; //vai buscar a lista de utilizadores ao localhost
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];

    const principal = document.getElementById(LISTA_MENSAGENS);
    let primeiraVez = true;

    let utilizadores_amigos = [];
    utilizadores.forEach(u => {
        seguidores.forEach(s =>{
            if((u.id == s.id_seguido && user_atual.id == s.id_seguidor) || (u.id == s.id_seguidor && user_atual.id == s.id_seguido)){
                utilizadores_amigos.push(u);
            }
        });
    });

    for(let i = 0; i < utilizadores_amigos.length; i++){
        if(utilizadores_amigos[i].id != user_atual.id){
            const div = document.createElement("div");
            div.classList.add("user");


            div.addEventListener("click", function(){
                //vai remover a classe active user de todos
                document.querySelectorAll(".user").forEach(u => {
                    u.classList.remove("active_user");
                });
                div.classList.add("active_user"); //seleciona esta classe
                carregarMensagensDosUtilizadores(utilizadores[i].id)
            });

            const img = document.createElement("img");
            img.src = "../Imagens/ImagemPerfil/" + utilizadores_amigos[i].foto + ".jpg"; //coloca a imagem nas mensagens
            const p_nome = document.createElement("p");
            p_nome.textContent = utilizadores_amigos[i].nome;

            img.addEventListener("click", function(){
                entrarPerfilOutro(utilizadores_amigos[i].id); //adiciona um evento para aceder ao perfil da outra pessoa
            });
 
            div.appendChild(img);
            div.appendChild(p_nome);

            principal.appendChild(div);

            if(primeiraVez){
                div.classList.add("active_user")
                div.click(); //seleciona alguem por default
                primeiraVez = false;
            }
        }
    }
}

function carregarMensagensDosUtilizadores(id){
    const btnEnviar =  document.getElementById(BTN_ENVIAR);
    btnEnviar.replaceWith(btnEnviar.cloneNode(true)); //clona o botão mas sem os event listeners

    const novoBtn = document.getElementById(BTN_ENVIAR); //cria um novo botão uma vez que o antigo já foi apagado do dom
    novoBtn.addEventListener("click", function() {
        enviaMensagem(id);
    });

    let mensagens = JSON.parse(localStorage.getItem("mensagens")) || []; //vai buscar as mensagens no localstorage
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));

    //vai buscar todas as mensagens entre os dois utilizadores
    let mensagens_atuais = mensagens.filter(m => (m.id_utilizador == user_atual.id || m.id_utilizador == id) && (m.id_recetor == user_atual.id || m.id_recetor == id));

    const div_mensagens = document.getElementById(MENSAGENS_ENVIADAS);

    //remove as mensagens anteriores da div
    let ultimoFilho = div_mensagens.lastElementChild;

    while(ultimoFilho){
        div_mensagens.removeChild(ultimoFilho);
        ultimoFilho = div_mensagens.lastElementChild;
    }

    //vai percorrer as mensagens filtradas e adicionar à div
    for(let i = 0; i < mensagens_atuais.length; i++){
        const conteudo_mensagem = document.createElement("p");
        conteudo_mensagem.textContent = mensagens_atuais[i].conteudo; //atribui o conteudo da mensagem

        //filtra as mensagens para aparecerem
        if(mensagens_atuais[i].id_utilizador == user_atual.id || mensagens_atuais[i].id_recetor == id){
            conteudo_mensagem.classList.add("mensagem_propria");
        }
        else if(mensagens_atuais[i].id_utilizador == id || mensagens_atuais[i].id_recetor == user_atual.id){
            conteudo_mensagem.classList.add("mensagem_outro");
        }

        div_mensagens.appendChild(conteudo_mensagem);
    }
}

function enviaMensagem(id){
    let texto = document.getElementById(TXT_MENSAGEM).value;
    if(!texto.trim() == ""){
        let mensagens = JSON.parse(localStorage.getItem("mensagens")) || []; //vai buscar as mensagens no localstorage
        let user_atual = JSON.parse(localStorage.getItem("user_atual"));
        let id_m = mensagens.length > 0 ? mensagens[mensagens.length - 1].id + 1 : 0;

        let novaMensagem = new Mensagem(id_m, user_atual.id, id, texto); //cria uma nova mensagem
        mensagens.push(novaMensagem);
        localStorage.setItem("mensagens",JSON.stringify(mensagens));

        document.getElementById(TXT_MENSAGEM).value = ""; //limpa o campo de mensagen

        carregarMensagensDosUtilizadores(id);
    }  
}

//Função que abre o perfil de outro utilizador
function entrarPerfilOutro(id){
    localStorage.setItem("perfil_pesquisado", id);
    window.location.href = "../Paginas/social_perfil_outros.html";
}