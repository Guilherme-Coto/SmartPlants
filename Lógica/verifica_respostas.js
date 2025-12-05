"use strict";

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

document.addEventListener("DOMContentLoaded", function() {
    if (window.location.pathname.includes('social_mensagens.html')) {
        return;
    }
    setInterval(verificarRespostasPendentes, 1000);
});

function verificarRespostasPendentes() {
    const agora = Date.now();
    let respostasPendentes = JSON.parse(localStorage.getItem("respostas_pendentes")) || [];
    
    if (respostasPendentes.length === 0) return;
    
    const respostasParaProcessar = respostasPendentes.filter(r => 
        r.timestamp <= agora && !r.processada
    );
    
    if (respostasParaProcessar.length === 0) return;
    
    respostasParaProcessar.forEach(resposta => {
        enviarRespostaAutomatica(resposta);
        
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

function enviarRespostaAutomatica(resposta) {
    import('../Modelos/Mensagem.js').then(module => {
        const Mensagem = module.Mensagem;
        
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
        const mensagemResposta = new Mensagem(id_m, resposta.idUtilizador, resposta.meuId, respostaAleatoria);
        mensagens.push(mensagemResposta);
        
        const chat = chats.find(c => 
            c.ids_utilizador.includes(resposta.idUtilizador) && 
            c.ids_utilizador.includes(resposta.meuId)
        );
        
        if (chat) {
            if (!chat.mensagens) chat.mensagens = [];
            chat.mensagens.push(mensagemResposta);
            chat.data = Date.now();
        }
        
        localStorage.setItem("mensagens", JSON.stringify(mensagens));
        localStorage.setItem("chats", JSON.stringify(chats));
        
        // ENVIAR NOTIFICAÇÃO DA RESPOSTA
        if (window.adicionarNotificacao) {
            window.adicionarNotificacao(
                `${resposta.nomeUtilizador} respondeu`,
                respostaAleatoria,
                'mensagem',
                { idRemetente: resposta.idUtilizador }
            );
        }
    });
}