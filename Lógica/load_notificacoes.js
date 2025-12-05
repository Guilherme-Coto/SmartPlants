// Este ficheiro NÃO precisa de importar nada - usa as funções globais

const CHAVE_UTILIZADOR_OBJETO = "user_atual"; 

document.addEventListener('DOMContentLoaded', () => {
    const notifBtn = document.getElementById('notif-btn');
    const popup = document.getElementById('notif-popup');
    const listEl = document.getElementById('notif-list');
    const badge = document.getElementById('notif-badge');
    const markAllBtn = document.getElementById('mark-all-read');
    
    if (!notifBtn || !popup || !listEl || !badge) {
        console.error("ERRO CRÍTICO: Elementos HTML de Notificação não encontrados.");
        return;
    }

    function getUserIdLogado() {
        const rawUser = localStorage.getItem(CHAVE_UTILIZADOR_OBJETO);
        if (!rawUser) return null; 
        try {
            const userObj = JSON.parse(rawUser);
            return userObj ? userObj.id : null; 
        } catch (e) {
            return null;
        }
    }
    
    function getStorageKey(userId) {
        return `notificacoes_user_${userId}`; 
    }
    
    function getNotificacoes() {
        const userId = getUserIdLogado();
        if (!userId) return []; 
        
        const key = getStorageKey(userId);
        const raw = localStorage.getItem(key);
        const dados = JSON.parse(raw) || [];
        
        return dados.map(item => ({
            id: item.id,
            titulo: item.titulo || '',
            corpo: item.corpo || '',
            tipo: item.tipo || 'sistema',
            dados: item.dados || null,
            timestamp: item.timestamp || new Date().toISOString(),
            lida: item.lida || false
        }));
    }
    
    function salvarNotificacoes(lista) {
        const key = getStorageKey(getUserIdLogado());
        localStorage.setItem(key, JSON.stringify(lista));
    }

    function initDefaultData() {
        const userId = getUserIdLogado();
        if (!userId) return;

        const storageKey = getStorageKey(userId);

        if (localStorage.getItem(storageKey) === null) {
            const agora = new Date();
            const haUmMin = new Date(agora.getTime() - 1 * 60000).toISOString();
            const haTresMin = new Date(agora.getTime() - 3 * 60000).toISOString();
            const haCincoMin = new Date(agora.getTime() - 5 * 60000).toISOString();

            const defaultNotifs = [
                { id: 1, titulo: '✨ Conta Criada', corpo: 'O teu perfil foi configurado.', timestamp: haUmMin, lida: false }, 
                { id: 2, titulo: '🌱 Bem-vindo', corpo: 'O Social Plants está pronto!', timestamp: haTresMin, lida: false }, 
                { id: 3, titulo: '🔔 Alerta Teste', corpo: 'Esta é uma notificação inicial.', timestamp: haCincoMin, lida: false }
            ];
            
            localStorage.setItem(storageKey, JSON.stringify(defaultNotifs));
        }
    }

    function timeAgo(dateString) {
        const date = new Date(dateString);
        const seconds = Math.floor((new Date() - date) / 1000);
        
        let interval = Math.floor(seconds / 31536000);
        if (interval > 1) return `Há ${interval} anos`;
        
        interval = Math.floor(seconds / 2592000);
        if (interval > 1) return `Há ${interval} meses`;
        
        interval = Math.floor(seconds / 86400);
        if (interval >= 1) return `Há ${interval} dias`;
        
        interval = Math.floor(seconds / 3600);
        if (interval >= 1) return `Há ${interval} h`;
        
        interval = Math.floor(seconds / 60);
        if (interval >= 1) return `Há ${interval} min`;
        
        return "Agora mesmo";
    }

    function navegarParaNotificacao(notificacao) {
        console.log("Clicou na notificação:", notificacao);
        
        // Marca como lida
        const lista = getNotificacoes();
        const notifIndex = lista.findIndex(n => n.id === notificacao.id);
        if (notifIndex !== -1) {
            lista[notifIndex].lida = true;
            salvarNotificacoes(lista);
        }
        
        popup.classList.remove('mostrar');
        
        // REDIRECIONAMENTO FUNCIONAL
        if (notificacao.tipo === 'mensagem') {
            console.log("Redirecionando para social_mensagens.html");
            window.location.href = 'social_mensagens.html';
        } 
        else if (notificacao.tipo === 'agua' || notificacao.tipo === 'fertilizante') {
            console.log("Redirecionando para meu_jardim.html");
            window.location.href = 'meu_jardim.html';
        }
        else {
            console.log("Notificação do sistema - apenas fecha popup");
        }
    }

    function renderizar() {
        const lista = getNotificacoes(); 
        listEl.innerHTML = '';
        
        const userId = getUserIdLogado();

        if (!userId) {
             listEl.innerHTML = '<li class="notif-empty" style="color:gray; font-weight:bold;">Sessão não iniciada. Faça login para ver notificações.</li>';
        } else if (lista.length === 0) {
            listEl.innerHTML = '<li class="notif-empty">Sem novas notificações.</li>';
        }

        lista.forEach(n => {
            const li = document.createElement('li');
            li.className = `notif-item ${n.lida ? '' : 'unread'}`; 
            li.innerHTML = `
                <span class="notif-title">${n.titulo}</span>
                <span class="notif-body">${n.corpo}</span>
                <span class="notif-time">${timeAgo(n.timestamp)}</span>
            `;
            
            // Botão eliminar individual
            const btnEliminar = document.createElement('button');
            btnEliminar.innerHTML = '×';
            btnEliminar.className = 'notif-delete-btn';
            btnEliminar.addEventListener('click', (e) => {
                e.stopPropagation();
                if (window.eliminarNotificacao) {
                    window.eliminarNotificacao(n.id);
                } else {
                    console.error('eliminarNotificacao não está disponível!');
                }
            });
            li.appendChild(btnEliminar);
            
            // Clique na notificação
            li.addEventListener('click', function(e) {
                if (!e.target.classList.contains('notif-delete-btn') && 
                    !e.target.parentElement.classList.contains('notif-delete-btn')) {
                    console.log("Clique na notificação detectado");
                    navegarParaNotificacao(n);
                }
            });
            
            li.style.cursor = 'pointer';
            listEl.appendChild(li);
        });

        const naoLidas = lista.filter(n => !n.lida).length;
        badge.style.display = naoLidas > 0 ? 'block' : 'none';
        badge.textContent = naoLidas;
    }
    
    window.atualizarInterfaceNotif = renderizar; 

    // Eventos
    notifBtn.addEventListener('click', (e) => {
        e.preventDefault(); 
        e.stopPropagation();
        renderizar(); 
        popup.classList.toggle('mostrar');
    });

    if (markAllBtn) {
        markAllBtn.addEventListener('click', () => {
            if (window.marcarTodasComoLidas) {
                window.marcarTodasComoLidas();
            } else {
                console.error('marcarTodasComoLidas não está disponível!');
            }
        });
    }

    const deleteAllBtn = document.getElementById('delete-all-notif');
    if (deleteAllBtn) {
        deleteAllBtn.addEventListener('click', () => {
            if (confirm("Tem a certeza que deseja eliminar TODAS as notificações?")) {
                if (window.eliminarTodasNotificacoes) {
                    window.eliminarTodasNotificacoes();
                } else {
                    console.error('eliminarTodasNotificacoes não está disponível!');
                }
            }
        });
    }

    document.addEventListener('click', (e) => {
        if (!popup.contains(e.target) && !notifBtn.contains(e.target)) {
            popup.classList.remove('mostrar');
        }
    });
    
    initDefaultData();
    renderizar();
});