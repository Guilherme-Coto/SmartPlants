let plantas = [];

// Vai buscar o ficheiro JSON com as plantas e guarda na variável "plantas"
// Depois chama a função para mostrar as plantas na página
async function carregarPlantas() {
    const res = await fetch("../plantas.json");
    plantas = await res.json();
    mostrarPlantas(plantas);
}

function mostrarPlantas(lista) {
    const div = document.getElementById("plant-list");
    div.innerHTML = "";

    if (lista.length === 0) {
        div.innerHTML = "<p>Nenhuma planta encontrada...</p>";
        return;
    }

    lista.forEach(p => {
        div.innerHTML += `
        <div class="plant-card">
            <img src="../Imagens/Plantas/${p.imagem}">
            <h4>${p.especie}</h4>
            <p>Rega: ${p.tempo_rega}</p>
            <p>Local: ${p.local}</p>
            <button class="btn-add" onclick="adicionarPlanta('${p.especie}')">
                <i class="fa-solid fa-plus"></i> Adicionar
            </button>
        </div>`;
    });
}

function adicionarPlanta(nome) {
    alert(`Não funciona`);
    // Fazer no futuro
}

function filtrar() {
    const pesquisa = document.getElementById("search-input").value.toLowerCase();
    const locais = [...document.querySelectorAll(".filter-local:checked")].map(e => e.value);
    const rega = document.getElementById("filter-rega").value;

    const filtrado = plantas.filter(p => {
        const matchNome = p.especie.toLowerCase().includes(pesquisa);
        const matchLocal = locais.length === 0 || locais.includes(p.local);
        const matchRega = rega === "" || p.tempo_rega.includes(rega);
        return matchNome && matchLocal && matchRega;
    });

    mostrarPlantas(filtrado);
}

document.getElementById("search-input").addEventListener("input", filtrar);
document.getElementById("filter-rega").addEventListener("change", filtrar);
document.querySelectorAll(".filter-local").forEach(cb => cb.addEventListener("change", filtrar));

carregarPlantas();