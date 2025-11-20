import { Notificacao } from '../Modelos/Notificacao.js'; 

const CHAVE_UTILIZADOR_OBJETO = "user_atual"; 
const MAX_NOTIFICATIONS = 5;

// Funções de Utilizador/Armazenamento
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

export function adicionarNotificacao(titulo, corpo) {
    if (!getUserIdLogado()) return;
    
    const lista = getNotificacoes();
    
    // Geração de ID ÚNICO e chamada do novo construtor com o ID
    const uniqueId = Date.now() + Math.random(); 
    const novaNotif = new Notificacao(uniqueId, titulo, corpo); 

    lista.unshift(novaNotif);

    if (lista.length > MAX_NOTIFICATIONS) {
        lista.pop();
    }

    salvarNotificacoes(lista);
    
    if (window.atualizarInterfaceNotif) {
        window.atualizarInterfaceNotif();
    }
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