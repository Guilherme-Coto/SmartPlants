//Este script gere as lógicas das mensagens

"use strict";

import { Mensagem } from "../Modelos/Mensagem.js";

/* IDs dos elementos do HTML */

/* Eventos */


function carregarUtilizadoresMensagens(){
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; //vai buscar a lista de utilizadores ao localhost
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    
    for(let i = 0; i < utilizadores.length; i++){
        if(utilizadores[id].id != user_atual.id){

        }
    }
}

function carregarMensagensDosUtilizadores(){

}

function enviaMensagem(){
    
}