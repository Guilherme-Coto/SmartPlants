"use strict";

import { Mensagem } from "../Modelos/Mensagem.js";
import { Chat } from "../Modelos/Chat.js";

/* IDs dos elementos do HTML */
const LISTA_MENSAGENS = "lista_pessoas";
const BTN_ENVIAR = "enviar";
const TXT_MENSAGEM = "mensagem_input";
const MENSAGENS_ENVIADAS = "mensagens_enviadas";
const BTN_CONVERSA_NOVA = "btn_conversa_nova";
const DIALOG_AMIGOS = "dialog_amigos";

/* Variáveis globais */
let currentChatId = null;
let pollingInterval = null;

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

/* Eventos */
document.addEventListener("DOMContentLoaded", function() {
    iniciarPaginaMensagens();
});

function iniciarPaginaMensagens() {
    carregarUtilizadoresMensagens();
    document.getElementById(BTN_CONVERSA_NOVA).addEventListener("click", abreDialogAmigos);
    
    // Configurar envio com Enter
    document.getElementById(TXT_MENSAGEM).addEventListener("keypress", function(e) {
        if (e.key === "Enter" && currentChatId) {
            enviaMensagem(currentChatId);
        }
    });
    
    // Iniciar polling para verificar novas mensagens
    iniciarPollingMensagens();
}

function iniciarPollingMensagens() {
    // Verificar novas mensagens a cada 2 segundos
    pollingInterval = setInterval(function() {
        if (currentChatId) {
            verificarNovasMensagensNoChatAtual();
        }
        verificarNovosChats();
    }, 2000);
}

// ================== FUNÇÕES PRINCIPAIS ==================

function carregarUtilizadoresMensagens() {    
    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; 
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); 

    const principal = document.getElementById(LISTA_MENSAGENS);
    
    // Limpar apenas os chats (mantendo o título e botão)
    const elementosUser = principal.querySelectorAll('.user');
    elementosUser.forEach(el => el.remove());
    
    let chats = (JSON.parse(localStorage.getItem("chats")) || [])
        .filter(c => c.ids_utilizador.includes(user_atual.id))
        .sort((a, b) => b.data - a.data);

    for(let i = 0; i < chats.length; i++){
        const outroId = chats[i].ids_utilizador.find(id => id !== user_atual.id);
        const outroUtilizador = utilizadores.find(u => u.id === outroId);
        
        if (!outroUtilizador) continue;
        
        const div = document.createElement("div");
        div.classList.add("user");
        div.dataset.userId = outroUtilizador.id;

        div.addEventListener("click", function(){
            document.querySelectorAll(".user").forEach(u => {
                u.classList.remove("active_user");
            });
            div.classList.add("active_user");
            currentChatId = outroUtilizador.id;
            carregarMensagensDosUtilizadores(outroUtilizador.id);
        });

        const img = document.createElement("img");
        img.src = "../Imagens/ImagemPerfil/" + outroUtilizador.foto + ".jpg"; 
        const p_nome = document.createElement("p");
        p_nome.textContent = outroUtilizador.nome;

        div.appendChild(img);
        div.appendChild(p_nome);
        principal.appendChild(div);

        // Selecionar primeiro chat
        if (i === 0 && !currentChatId) {
            div.classList.add("active_user");
            currentChatId = outroUtilizador.id;
            setTimeout(() => carregarMensagensDosUtilizadores(outroUtilizador.id), 100);
        }
    }
    
    // Se não houver chats
    if (chats.length === 0) {
        const semChats = document.createElement("p");
        semChats.textContent = "Sem conversas";
        semChats.style.padding = "20px";
        semChats.style.color = "#666";
        principal.appendChild(semChats);
    }
}

function carregarMensagensDosUtilizadores(id){
    // Atualizar botão de enviar
    const btnEnviar = document.getElementById(BTN_ENVIAR);
    btnEnviar.onclick = function() { enviaMensagem(id); };
    
    let mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let mensagens_atuais = mensagens.filter(m => 
        (m.id_utilizador === user_atual.id && m.id_recetor === id) || 
        (m.id_utilizador === id && m.id_recetor === user_atual.id)
    );

    const div_mensagens = document.getElementById(MENSAGENS_ENVIADAS);
    div_mensagens.innerHTML = "";

    for(let i = 0; i < mensagens_atuais.length; i++){
        const conteudo_mensagem = document.createElement("p");
        conteudo_mensagem.textContent = mensagens_atuais[i].conteudo;

        if(mensagens_atuais[i].id_utilizador == user_atual.id){
            conteudo_mensagem.classList.add("mensagem_propria");
        } else {
            conteudo_mensagem.classList.add("mensagem_outro");
        }

        div_mensagens.appendChild(conteudo_mensagem);
    }
    
    // Scroll para baixo
    div_mensagens.scrollTop = div_mensagens.scrollHeight;
}

function enviaMensagem(id){
    let texto = document.getElementById(TXT_MENSAGEM).value.trim();
    if(!texto) return;
    
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));

    let chats = JSON.parse(localStorage.getItem("chats")) || [];
    let chat_atual = chats.find(c => c.ids_utilizador.includes(id) && c.ids_utilizador.includes(user_atual.id));

    if(!chat_atual){
        let id_c = chats.length > 0 ? chats[chats.length - 1].id + 1 : 0;
        chat_atual = new Chat(id_c, [user_atual.id, id]);
        chats.push(chat_atual);
    }

    let mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
    let id_m = mensagens.length > 0 ? mensagens[mensagens.length - 1].id + 1 : 0;
    
    let novaMensagem = new Mensagem(id_m, user_atual.id, id, texto);
    mensagens.push(novaMensagem);
    
    if(!chat_atual.mensagens) chat_atual.mensagens = [];
    chat_atual.mensagens.push(novaMensagem);
    chat_atual.data = Date.now();
    
    localStorage.setItem("mensagens", JSON.stringify(mensagens));
    localStorage.setItem("chats", JSON.stringify(chats));

    document.getElementById(TXT_MENSAGEM).value = "";
    carregarMensagensDosUtilizadores(id);
    
    // Agendar resposta automática
    const utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || [];
    const utilizadorDestino = utilizadores.find(u => u.id === id);
    
    if (utilizadorDestino && UTILIZADORES_JSON.includes(utilizadorDestino.nome)) {
        const respostaAgendada = {
            idUtilizador: id,
            meuId: user_atual.id,
            nomeUtilizador: utilizadorDestino.nome,
            timestamp: Date.now() + 3000,
            processada: false
        };
        
        let respostasPendentes = JSON.parse(localStorage.getItem("respostas_pendentes")) || [];
        respostasPendentes.push(respostaAgendada);
        localStorage.setItem("respostas_pendentes", JSON.stringify(respostasPendentes));
    }
}

function verificarNovasMensagensNoChatAtual() {
    if (!currentChatId) return;
    
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));
    const mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
    
    // Ver quantas mensagens temos atualmente na UI
    const div_mensagens = document.getElementById(MENSAGENS_ENVIADAS);
    const mensagensNaUI = div_mensagens.querySelectorAll('p').length;
    
    // Ver quantas mensagens existem no storage para este chat
    const mensagensNoStorage = mensagens.filter(m => 
        (m.id_utilizador === user_atual.id && m.id_recetor === currentChatId) || 
        (m.id_utilizador === currentChatId && m.id_recetor === user_atual.id)
    ).length;
    
    // Se os números forem diferentes, atualizar
    if (mensagensNaUI !== mensagensNoStorage) {
        carregarMensagensDosUtilizadores(currentChatId);
    }
}

function verificarNovosChats() {
    const user_atual = JSON.parse(localStorage.getItem("user_atual"));
    const chats = JSON.parse(localStorage.getItem("chats")) || [];
    
    // Ver quantos chats temos na UI
    const chatsNaUI = document.querySelectorAll('.user').length;
    
    // Ver quantos chats existem no storage
    const meusChats = chats.filter(c => c.ids_utilizador.includes(user_atual.id)).length;
    
    // Se os números forem diferentes, recarregar lista
    if (chatsNaUI !== meusChats) {
        // Guardar chat atual antes de recarregar
        const chatAtualAntes = currentChatId;
        
        // Recarregar lista
        carregarUtilizadoresMensagens();
        
        // Restaurar chat selecionado se ainda existir
        if (chatAtualAntes) {
            const chatElement = document.querySelector(`.user[data-user-id="${chatAtualAntes}"]`);
            if (chatElement) {
                chatElement.classList.add("active_user");
                currentChatId = chatAtualAntes;
                carregarMensagensDosUtilizadores(chatAtualAntes);
            }
        }
    }
    verificarRespostasPendentes();
}

function verificarRespostasPendentes() {
    const agora = Date.now();
    let respostasPendentes = JSON.parse(localStorage.getItem("respostas_pendentes")) || [];
    
    if (respostasPendentes.length === 0) return;
    
    const respostasParaProcessar = respostasPendentes.filter(r => 
        r.timestamp <= agora && !r.processada
    );
    
    if (respostasParaProcessar.length === 0) return;
    
    respostasParaProcessar.forEach(resposta => {
        enviarRespostaAutomatica(resposta.idUtilizador, resposta.meuId, resposta.nomeUtilizador);
        
        const index = respostasPendentes.findIndex(r => 
            r.idUtilizador === resposta.idUtilizador && 
            r.timestamp === resposta.timestamp
        );
        
        if (index !== -1) {
            respostasPendentes[index].processada = true;
        }
    });
    
    respostasPendentes = respostasPendentes.filter(r => 
        !r.processada || (agora - r.timestamp) < 60000
    );
    
    localStorage.setItem("respostas_pendentes", JSON.stringify(respostasPendentes));
}

function enviarRespostaAutomatica(utilizadorId, meuId, nomeUtilizador) {
    const chats = JSON.parse(localStorage.getItem("chats")) || [];
    const mensagens = JSON.parse(localStorage.getItem("mensagens")) || [];
    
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
        if (!chat.mensagens) chat.mensagens = [];
        chat.mensagens.push(mensagemResposta);
        chat.data = Date.now();
    }
    
    localStorage.setItem("mensagens", JSON.stringify(mensagens));
    localStorage.setItem("chats", JSON.stringify(chats));
    
    if (currentChatId === utilizadorId) {
        carregarMensagensDosUtilizadores(utilizadorId);
    }
}


function entrarPerfilOutro(id){
    localStorage.setItem("perfil_pesquisado", id);
    window.location.href = "../Paginas/social_perfil_outros.html";
}

function abreDialogAmigos() {
    const dialog = document.getElementById(DIALOG_AMIGOS);
    dialog.innerHTML = "";

    // Header
    const header = document.createElement("div");
    header.classList.add("dialog-header-amigos");
    
    const titulo = document.createElement("h3");
    titulo.textContent = "Nova Conversa";
    
    header.appendChild(titulo);
    
    // Botão X DENTRO do header
    const btnFechar = document.createElement("button");
    btnFechar.classList.add("dialog-fechar-amigos");
    btnFechar.innerHTML = "&times;";
    btnFechar.addEventListener("click", fecharDialogAmigos);
    header.appendChild(btnFechar);
    
    dialog.appendChild(header);

    // Conteúdo
    const content = document.createElement("div");
    content.classList.add("dialog-content-amigos");
    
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

    if(utilizadores_amigos.length > 0){
        for(let i = 0; i < utilizadores_amigos.length; i++){
            const div = document.createElement("div");
            div.classList.add("dialog-user-item");
            const img = document.createElement("img");
            img.src = "../Imagens/ImagemPerfil/" + utilizadores_amigos[i].foto + ".jpg";
            const p_nome = document.createElement("p");
            p_nome.textContent = utilizadores_amigos[i].nome;
        
            const btnIniciarNovoChat = document.createElement("button");
            btnIniciarNovoChat.classList.add("dialog-conversar-btn");
            btnIniciarNovoChat.textContent = "Conversar";
            btnIniciarNovoChat.addEventListener("click", function(){
                iniciaNovaConversa(utilizadores_amigos[i].id);
            });

            div.appendChild(img);
            div.appendChild(p_nome);
            div.appendChild(btnIniciarNovoChat);
            content.appendChild(div);
        }
    }
    else{
        const p = document.createElement("p");
        p.textContent = "Não tem nenhum amigo para começar conversas, siga alguém para poder começar a conversar.";
        p.classList.add("dialog-message-amigos");
        
        const btnContainer = document.createElement("div");
        btnContainer.classList.add("dialog-buttons-amigos");
        
        const button = document.createElement("button");
        button.textContent = "Procurar novos amigos";
        button.classList.add("dialog-procurar-btn");
        button.addEventListener("click", function(){
            window.location.href = "../Paginas/social_pesquisa.html";
        });

        const buttonCancelar = document.createElement("button");
        buttonCancelar.textContent = "Cancelar";
        buttonCancelar.classList.add("dialog-cancelar-btn");
        buttonCancelar.addEventListener("click", fecharDialogAmigos);

        btnContainer.appendChild(button);
        btnContainer.appendChild(buttonCancelar);

        content.appendChild(p);
        content.appendChild(btnContainer);
    }

    dialog.appendChild(content);
    dialog.showModal();
}

function iniciaNovaConversa(id){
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
    dialog.close();
}