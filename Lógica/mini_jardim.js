"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // Pega as plantas do localStorage
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada

    plantas = plantas.filter(p => p.id_utilizador == user_atual.id).slice(-7); // últimas 7 plantas

    const topContainer = document.getElementById("mini_jardim_top");
    const bottomContainer = document.getElementById("mini_jardim_bottom");

    topContainer.innerHTML = "";
    bottomContainer.innerHTML = "";

    // --- Linha de cima: botão "+" primeiro ---
    const botao = document.createElement("div");
    botao.className = "mini-add";
    botao.textContent = "+";
    botao.onclick = () => window.location.href = 'adicionar_planta.html';
    topContainer.appendChild(botao);

    // Filtra plantas que têm imagem válida
    const plantasComFoto = plantas.filter(p => p.foto && p.foto.trim() !== "").reverse();

    // Primeira linha: até 3 plantas
    const numTopPlants = Math.min(3, plantasComFoto.length);
    for (let i = 0; i < numTopPlants; i++) {
        const planta = plantasComFoto[i];
        const divPlanta = document.createElement("div");
        divPlanta.className = "mini-planta";
        divPlanta.innerHTML = `
            <img src="../Imagens/Plantas/${planta.foto}" alt="${planta.nome}">
            <span>${planta.nome}</span>
        `;
        topContainer.appendChild(divPlanta);
    }

    // Segunda linha: plantas restantes (até 4)
    const plantasRestantes = plantasComFoto.slice(numTopPlants, numTopPlants + 4);
    for (const planta of plantasRestantes) {
        const divPlanta = document.createElement("div");
        divPlanta.className = "mini-planta";
        divPlanta.innerHTML = `
            <img src="../Imagens/Plantas/${planta.foto}" alt="${planta.nome}">
            <span>${planta.nome}</span>
        `;
        bottomContainer.appendChild(divPlanta);
    }
});
