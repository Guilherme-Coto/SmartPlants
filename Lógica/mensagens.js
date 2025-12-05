//Este script gere as lógicas das mensagens

"use strict";

import { Mensagem } from "../Modelos/Mensagem.js";
import { Seguidor } from "../Modelos/Seguidor.js";
import { Chat } from "../Modelos/Chat.js";

/* IDs dos elementos do HTML */
const LISTA_MENSAGENS = "lista_pessoas";
const BTN_ENVIAR = "enviar";
const TXT_MENSAGEM = "mensagem_input";
const MENSAGENS_ENVIADAS = "mensagens_enviadas";
const BTN_CONVERSA_NOVA = "btn_conversa_nova";
const DIALOG_AMIGOS = "dialog_amigos"; 

/* Eventos */
document.addEventListener("DOMContentLoaded", function() {
    carregarUtilizadoresMensagens();
    document.getElementById(BTN_CONVERSA_NOVA).addEventListener("click", abreDialogAmigos);
    
    if(!JSON.parse(localStorage.getItem("mensagem_enviada"))){
        localStorage.setItem("mensagem_enviada", true);
        enviaMensagemAleatoria();
    }
});

//carrega os utilizadores com mensagens
function carregarUtilizadoresMensagens(){    
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; 
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); 
    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];

    const principal = document.getElementById(LISTA_MENSAGENS);
    let primeiraVez = true;

    let chats = (JSON.parse(localStorage.getItem("chats")) || []).filter(c => c.ids_utilizador.includes(user_atual.id));
    chats.sort((a, b) => b.data - a.data);
    chats.reverse();

    let utilizadores_chats = [];
    
    utilizadores.forEach(u => {
        if(u.id != user_atual.id){
            chats.forEach(c =>{ 
                if((c.ids_utilizador.includes(u.id))){
                    utilizadores_chats.push(u);
                }
            });
        }
    });

    for(let i = 0; i < chats.length; i++){
        if(chats[i].id != user_atual.id){
            const div = document.createElement("div");
            div.classList.add("user");

            div.addEventListener("click", function(){
                document.querySelectorAll(".user").forEach(u => {
                    u.classList.remove("active_user");
                });
                div.classList.add("active_user");
                carregarMensagensDosUtilizadores(utilizadores_chats[i].id)
            });

            const img = document.createElement("img");
            img.src = "../Imagens/ImagemPerfil/" + utilizadores_chats[i].foto + ".jpg"; 
            const p_nome = document.createElement("p");
            p_nome.textContent = utilizadores_chats[i].nome;

            img.addEventListener("click", function(){
                entrarPerfilOutro(utilizadores_chats[i].id);
            });
 
            div.appendChild(img);
            div.appendChild(p_nome);

            principal.appendChild(div);

            if(primeiraVez){
                div.classList.add("active_user")
                div.click();
                primeiraVez = false;
            }
        }
    }
}

function carregarMensagensDosUtilizadores(id){
    const btnEnviar =  document.getElementById(BTN_ENVIAR);
    btnEnviar.replaceWith(btnEnviar.cloneNode(true));

    const novoBtn = document.getElementById(BTN_ENVIAR);
    novoBtn.addEventListener("click", function() {
        enviaMensagem(id);
    });

    let mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let mensagens_atuais = mensagens.filter(m => (m.id_utilizador === user_atual.id && m.id_recetor === id) || (m.id_utilizador === id && m.id_recetor === user_atual.id));

    const div_mensagens = document.getElementById(MENSAGENS_ENVIADAS);

    let ultimoFilho = div_mensagens.lastElementChild;

    while(ultimoFilho){
        div_mensagens.removeChild(ultimoFilho);
        ultimoFilho = div_mensagens.lastElementChild;
    }

    for(let i = 0; i < mensagens_atuais.length; i++){
        const conteudo_mensagem = document.createElement("p");
        conteudo_mensagem.textContent = mensagens_atuais[i].conteudo;

        if(mensagens_atuais[i].id_utilizador == user_atual.id || mensagens_atuais[i].id_recetor == id){
            conteudo_mensagem.classList.add("mensagem_propria");
        }
        else if(mensagens_atuais[i].id_utilizador == id || mensagens_atuais[i].id_recetor == user_atual.id){
            conteudo_mensagem.classList.add("mensagem_outro");
        }

        div_mensagens.appendChild(conteudo_mensagem);
    }
}

// Lista dos 50 utilizadores do JSON
const UTILIZADORES_JSON = [
    "João Carvalho", "Maria Matos", "Tiago Ribeiro", "Inês Figueiredo",
    "Miguel Fonseca", "Ana Catarina Marques", "Diogo Pires", "Beatriz Lobo",
    "Pedro Morais", "Sofia Almeida", "Ricardo Batista", "Margarida Sousa",
    "André Correia", "Catarina Gonçalves", "Hugo Cardoso", "Leonor Ferreira",
    "Vasco Pinto", "Carolina Neves", "Rui Barros", "Helena Dias",
    "Álvaro Coelho", "Filipa Moreira", "Gonçalo Matias", "Rita Campos",
    "Filipe Henriques", "Sara Ventura", "Eduardo Loureiro", "Marta Pacheco",
    "Nuno Leite", "Cláudia Mendes", "Tomás Rocha", "Joana Esteves",
    "Bruno Reis", "Luísa Craveiro", "Alexandre Freitas", "Daniela Coutinho",
    "Fábio Amaral", "Vera Paiva", "Artur Teixeira", "Raquel Barreira",
    "Henrique Serrano", "Diana Farinha", "Isac Monteiro", "Teresa Valente",
    "Jorge Simões", "Patrícia Salgado", "Cristiano Abreu", "Mariana Belchior",
    "Luís Tavares", "Daniela Faria"
];

function enviaMensagem(id){
    let texto = document.getElementById(TXT_MENSAGEM).value;
    if(!texto.trim() == ""){
        const user_atual = JSON.parse(localStorage.getItem("user_atual"));

        let chats = JSON.parse(localStorage.getItem("chats")) || [];
        let chat_atual = chats.find(c => c.ids_utilizador.includes(id) && c.ids_utilizador.includes(user_atual.id))

        if(chat_atual == undefined){
            let id_c = chats.length > 0 ? chats[chats.length - 1].id + 1 : 0;
            chat_atual = new Chat(id_c, [user_atual.id, id]);
            chats.push(chat_atual);
        }

        let mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
        let id_m = mensagens.length > 0 ? mensagens[mensagens.length - 1].id + 1 : 0;
        
        let novaMensagem = new Mensagem(id_m, user_atual.id, id, texto);
        mensagens.push(novaMensagem);
        
        chats.find(c => c.ids_utilizador.includes(id) && c.ids_utilizador.includes(user_atual.id)).mensagens.push(novaMensagem);
        chats.find(c => c.ids_utilizador.includes(id) && c.ids_utilizador.includes(user_atual.id)).data = Date.now();
        
        localStorage.setItem("mensagens", JSON.stringify(mensagens));
        localStorage.setItem("chats", JSON.stringify(chats));

        document.getElementById(TXT_MENSAGEM).value = "";

        carregarMensagensDosUtilizadores(id);
        
        const utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || [];
        const utilizadorDestino = utilizadores.find(u => u.id === id);
        
        if (utilizadorDestino && UTILIZADORES_JSON.includes(utilizadorDestino.nome)) {
            setTimeout(() => {
                enviarRespostaAutomatica(id, user_atual.id, utilizadorDestino.nome);
            }, 5000);
        }
    }  
}

function enviarRespostaAutomatica(utilizadorId, meuId, nomeUtilizador) {
    const chats = JSON.parse(localStorage.getItem("chats")) || [];
    const mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || [];
    
    const respostas = [
        "Obrigado pela mensagem!",
        "Recebi a tua mensagem.",
        "Olá! Como estás?",
        "Interessante!",
        "Percebi, obrigado!"
    ];
    
    const respostaAleatoria = respostas[Math.floor(Math.random() * respostas.length)];
    
    const id_m = mensagens.length > 0 ? mensagens[mensagens.length - 1].id + 1 : 0;
    const mensagemResposta = new Mensagem(id_m, utilizadorId, meuId, respostaAleatoria);
    mensagens.push(mensagemResposta);
    
    const chat = chats.find(c => c.ids_utilizador.includes(utilizadorId) && c.ids_utilizador.includes(meuId));
    if (chat) {
        chat.mensagens.push(mensagemResposta);
        chat.data = Date.now();
    }
    
    localStorage.setItem("mensagens", JSON.stringify(mensagens));
    localStorage.setItem("chats", JSON.stringify(chats));
    
    if (window.adicionarNotificacao) {
        window.adicionarNotificacao(
            nomeUtilizador + " respondeu",
            respostaAleatoria,
            'mensagem',
            { idRemetente: utilizadorId }
        );
    }
    
    const elementoAtivo = document.querySelector('.active_user');
    if (elementoAtivo) {
        carregarMensagensDosUtilizadores(utilizadorId);
    }
}

function entrarPerfilOutro(id){
    localStorage.setItem("perfil_pesquisado", id);
    window.location.href = "../Paginas/social_perfil_outros.html";
}

function enviaMensagemAleatoria(){
    const user_atual = JSON.parse(localStorage.getItem("user_atual")); 
    const mensagens_pre = JSON.parse(localStorage.getItem("mensagens_pre"));

    let seguidores = JSON.parse(localStorage.getItem("seguidores")) || [];
    let seguidores_pessoais = seguidores.filter(s => s.id_seguido == user_atual.id);
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")).filter(u => UTILIZADORES_JSON.includes(u.nome));
    let mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];

    let utilizadores_viaveis = [];

    utilizadores.forEach(u => {
        if(!(seguidores_pessoais.find(s => s.id_seguidor == u.id))){
            utilizadores_viaveis.push(u);
        }
    });

    if (utilizadores_viaveis.length === 0) return;

    let aleatorioUser = utilizadores_viaveis[Math.floor(Math.random() * utilizadores_viaveis.length)];

    let id_s = seguidores.length > 0 ? seguidores[seguidores.length - 1].id + 1 : 0;
    let seguimento = new Seguidor(id_s, user_atual.id, aleatorioUser.id);
    seguidores.push(seguimento);

    let aleatorio_m = Math.floor(Math.random() * mensagens_pre.length);
    let id_m = mensagens.length > 0 ? mensagens[mensagens.length - 1].id + 1 : 0;
    let mensagem = new Mensagem(id_m, aleatorioUser.id, user_atual.id, mensagens_pre[aleatorio_m].mensagem_inicial);
    mensagens.push(mensagem);

    if (window.adicionarNotificacao) {
        window.adicionarNotificacao(
            "Nova mensagem de " + aleatorioUser.nome,
            mensagens_pre[aleatorio_m].mensagem_inicial,
            'mensagem',
            { idRemetente: aleatorioUser.id }
        );
    }

    localStorage.setItem("seguidores", JSON.stringify(seguidores));
    localStorage.setItem("mensagens", JSON.stringify(mensagens));

    location.reload();
}

function abreDialogAmigos(){
    
    const dialog = document.getElementById(DIALOG_AMIGOS);
    dialog.innerHTML = "";

    let procura = true;

    const user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let chats_atuais = (JSON.parse(localStorage.getItem("chats")) || []).filter(c => c.ids_utilizador.includes(user_atual.id));
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || [];
    let seguidores = (JSON.parse(localStorage.getItem("seguidores")) || []);

    let utilizadores_amigos = utilizadores.filter(u => u.id !== user_atual.id).filter(u => {
        let haRelacao = seguidores.some(s => 
            (u.id === s.id_seguido && user_atual.id === s.id_seguidor) ||
            (u.id === s.id_seguidor && user_atual.id === s.id_seguido)
        );

        if (!haRelacao) return false;

        let jaTemChat = chats_atuais.some(c => c.ids_utilizador.includes(u.id));
        
        return !jaTemChat;
    });

    for(let i = 0; i < utilizadores_amigos.length; i++){
        const div = document.createElement("div");
        div.classList.add("divUserNovoChat")
        const img = document.createElement("img");
        img.src = "../Imagens/ImagemPerfil/" + utilizadores_amigos[i].foto + ".jpg";
        const p_nome = document.createElement("p");
        p_nome.textContent = utilizadores_amigos[i].nome;
    
        const btnIniciarNovoChat = document.createElement("button");
        btnIniciarNovoChat.classList.add("btnIniciarNovoChat");
        btnIniciarNovoChat.addEventListener("click", function(){
            iniciaNovaConversa(utilizadores_amigos[i].id);
        });

        btnIniciarNovoChat.textContent = "Iniciar uma nova conversa";

        div.appendChild(img);
        div.appendChild(p_nome);
        div.appendChild(btnIniciarNovoChat);
        div.classList.add("utilizador_elemento");

        dialog.appendChild(div);
    }

    dialog.showModal();
}

function iniciaNovaConversa(id){
    fecharDialogAmigos();
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let chats = JSON.parse(localStorage.getItem("chats")) || [];
    let id_c = chats.length > 0 ? chats[chats.length - 1].id + 1 : 0;
    let novo_chat = new Chat(id_c, [user_atual.id, id]);
    chats.push(novo_chat);

    localStorage.setItem("chats", JSON.stringify(chats));

    fecharDialogAmigos();
    location.reload();
}

function fecharDialogAmigos(){
    const dialog = document.getElementById(DIALOG_AMIGOS);

    let ultimoFilho = dialog.lastElementChild;
    while(ultimoFilho){
        dialog.removeChild(ultimoFilho);
        ultimoFilho = dialog.lastElementChild;
    }

    dialog.close();
}