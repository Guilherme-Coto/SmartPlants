"use strict";

document.addEventListener("DOMContentLoaded", function(){
    setInterval(function(){
        diminuiEstadoDasPlantas(5, 2);
    }, 30000);
});

function diminuiEstadoDasPlantas(percentagem_rega, percentagem_fertilizante){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let plantas = JSON.parse(localStorage.getItem("plantas"));

    if (!user_atual || !plantas) return;

    for (let i = 0; i < plantas.length; i++) {
        if (plantas[i].id_utilizador == user_atual.id) {
            if (plantas[i].estado_rega > 0) {
                plantas[i].estado_rega -= percentagem_rega;
                if (plantas[i].estado_rega < 0) plantas[i].estado_rega = 0;
            }
            verificarLimiar("Água", plantas[i], "estado_rega");

            if (plantas[i].estado_fertilizante > 0) {
                plantas[i].estado_fertilizante -= percentagem_fertilizante;
                if (plantas[i].estado_fertilizante < 0) plantas[i].estado_fertilizante = 0;
            }
            verificarLimiar("Fertilizante", plantas[i], "estado_fertilizante");
        }
    }

    localStorage.setItem("plantas", JSON.stringify(plantas));
}

function verificarLimiar(tipo, planta, campo){
    const valor = planta[campo];

    if (!planta.notifFlags) planta.notifFlags = {};
    if (!planta.notifFlags[campo]) planta.notifFlags[campo] = {
        limiar50: false,
        limiar20: false,
        limiar0: false
    };

    if (valor <= 50 && !planta.notifFlags[campo].limiar50) {
        disparaNotificacao(tipo, planta.nome, 50);
        planta.notifFlags[campo].limiar50 = true;
    }
    if (valor <= 20 && !planta.notifFlags[campo].limiar20) {
        disparaNotificacao(tipo, planta.nome, 20);
        planta.notifFlags[campo].limiar20 = true;
    }
    if (valor <= 0 && !planta.notifFlags[campo].limiar0) {
        disparaNotificacao(tipo, planta.nome, 0);
        planta.notifFlags[campo].limiar0 = true;
    }
}

function disparaNotificacao(tipo, nomePlanta, valor){
    let titulo = `⚠️ ${nomePlanta} necessita de ${tipo}`;
    let corpo = `${tipo} da planta "${nomePlanta}" atingiu ${valor}%.`;
    
    // Usa a constante global TIPOS_NOTIFICACAO
    let tipoNotificacao;
    
    if (tipo === 'Água') {
        tipoNotificacao = window.TIPOS_NOTIFICACAO ? window.TIPOS_NOTIFICACAO.AGUA : 'agua';
    } else if (tipo === 'Fertilizante') {
        tipoNotificacao = window.TIPOS_NOTIFICACAO ? window.TIPOS_NOTIFICACAO.FERTILIZANTE : 'fertilizante';
    } else {
        tipoNotificacao = 'sistema';
    }

    console.log(`🌱 Enviando notificação ${tipoNotificacao}: ${titulo}`);
    
    if (window.adicionarNotificacao) {
        window.adicionarNotificacao(titulo, corpo, tipoNotificacao);
    }
}