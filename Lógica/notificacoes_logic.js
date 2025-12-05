import { Notificacao } from '../Modelos/Notificacao.js'; 

const CHAVE_UTILIZADOR_OBJETO = "user_atual"; 
const MAX_NOTIFICATIONS = 20;

// Exportar constantes para usar globalmente
export const TIPOS_NOTIFICACAO = {
    SISTEMA: 'sistema',
    MENSAGEM: 'mensagem',
    AGUA: 'agua',
    FERTILIZANTE: 'fertilizante'
};

function getUserIdLogado() {
    const rawUser = localStorage.getItem(CHAVE_UTILIZADOR_OBJETO);
    if (!rawUser) return null; 
    try {
        const userObj = JSON.parse(rawUser);
        return userObj && userObj.id ? userObj.id : null; 
    } catch (e) {
        return null;
    }
}

function getStorageKey() {
    const userId = getUserIdLogado();
    return `notificacoes_user_${userId || 'GLOBAL_FALLBACK'}`; 
}

function getNotificacoes() {
    const key = getStorageKey();
    const raw = localStorage.getItem(key);
    return JSON.parse(raw) || [];
}

function salvarNotificacoes(lista) {
    const key = getStorageKey();
    localStorage.setItem(key, JSON.stringify(lista));
}

function mostrarPopupNotificacao(mensagem) {
    const popup = document.getElementById("popupNotificacao");
    if (!popup) return;
    popup.textContent = mensagem;
    popup.classList.add("mostrar");

    setTimeout(() => {
        popup.classList.remove("mostrar");
    }, 3000);
}

export function adicionarNotificacao(titulo, corpo, tipo = 'sistema', dados = null) {
    if (!getUserIdLogado()) return;
    
    const lista = getNotificacoes();
    const uniqueId = Date.now() + Math.random(); 
    
    const novaNotif = {
        id: uniqueId,
        titulo: titulo,
        corpo: corpo,
        tipo: tipo,
        dados: dados,
        timestamp: new Date().toISOString(),
        lida: false
    };
    
    lista.unshift(novaNotif);
    if (lista.length > MAX_NOTIFICATIONS) {
        lista.pop();
    }

    salvarNotificacoes(lista);
    
    if (window.atualizarInterfaceNotif) {
        window.atualizarInterfaceNotif();
    }

    mostrarPopupNotificacao(titulo);
    return novaNotif;
}

export function adicionarNotificacaoMensagem(nomeRemetente, textoMensagem, idRemetente) {
    console.log(`🔔 Criando notificação de mensagem de ${nomeRemetente}`);
    
    return adicionarNotificacao(
        `💬 Nova mensagem de ${nomeRemetente}`,
        textoMensagem,
        'mensagem',
        { idRemetente: idRemetente }
    );
}

export function marcarTodasComoLidas() {
    if (!getUserIdLogado()) return; 

    const lista = getNotificacoes();
    lista.forEach(n => n.lida = true);
    salvarNotificacoes(lista);
    
    if (window.atualizarInterfaceNotif) {
        window.atualizarInterfaceNotif();
    }
}

export function eliminarNotificacao(id) {
    const userId = getUserIdLogado();
    if (!userId) return;

    const lista = getNotificacoes();
    const novasNotificacoes = lista.filter(n => n.id !== id);
    
    const key = `notificacoes_user_${userId}`;
    localStorage.setItem(key, JSON.stringify(novasNotificacoes));
    
    if (window.atualizarInterfaceNotif) {
        window.atualizarInterfaceNotif();
    }
}

export function eliminarTodasNotificacoes() {
    const userId = getUserIdLogado();
    if (!userId) return;

    const key = `notificacoes_user_${userId}`;
    localStorage.setItem(key, JSON.stringify([]));
    
    if (window.atualizarInterfaceNotif) {
        window.atualizarInterfaceNotif();
    }
}

window.adicionarNotificacao = adicionarNotificacao;
window.adicionarNotificacaoMensagem = adicionarNotificacaoMensagem;
window.marcarTodasComoLidas = marcarTodasComoLidas;
window.eliminarNotificacao = eliminarNotificacao;
window.eliminarTodasNotificacoes = eliminarTodasNotificacoes;
window.TIPOS_NOTIFICACAO = TIPOS_NOTIFICACAO;