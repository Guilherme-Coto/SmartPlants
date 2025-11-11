"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // Pega as plantas do localStorage
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada

    plantas = plantas.filter(p => p.id_utilizador == user_atual.id).slice(-6); // últimas 6 plantas

    const topContainer = document.getElementById("mini_jardim_top");
    topContainer.innerHTML = "";
    

    

    // --- Linha de cima: botão "+" primeiro ---
    const botao = document.createElement("div");
    botao.className = "mini-add";
    botao.textContent = "+";
    botao.onclick = () => window.location.href = 'adicionar_planta.html';
    topContainer.appendChild(botao);

    // Filtra plantas que têm imagem válida
    const plantasComFoto = plantas.filter(p => p.foto && p.foto.trim() !== "").reverse();

    // Primeira linha: até 6 plantas
    const numTopPlants = Math.min(6, plantasComFoto.length);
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

    
});
