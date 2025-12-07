//Script responsável por mostrar as plantas e operações inerentes

"use strict";

/* IDs dos elementos do HTML */
const LISTA_PLANTAS = "lista_plantas";
const DIALOG_ELIMINAR = "dialog_eliminar";
const DIALOG_EDITAR = "dialog_editar";
const BTN_EDITAR = "btnEditarPlanta";
const BTN_CANCELAR_EDITAR = "btnCancelarEditar";
const TXT_EDITAR_NOME = "txtEditarNome"
const SLC_EDITAR_ESPECIE = "slcEditarEspecie";
//informações da dialog de informações
const DIALOG_INFORMACOES = "dialog_info";
const IMG_INFO = "info_img";
const NOME_INFO = "info_nome";
const ESPECIE_INFO = "info_especie";
const LUZ_INFO = "info_luz";
const AGUA_INFO = "info_agua";
const FERTILIZANTE_INFO = "info_fert";
const BTN_FECHAR_INFO = "btnFecharInfo";
const BTN_REGAR = "btnRegar";
const BTN_FERTILIZAR = "btnFertilizar";

let plantas_db = [];

//Evento do carregamento da página
document.addEventListener("DOMContentLoaded", function(){
    configuracoesInicias();
    setInterval(function(){
        destroiCarregamento();
        carregaPlantas();
    }, 30000);
});

document.getElementById(BTN_FECHAR_INFO).addEventListener("click", fechaDialogDetalhes);

/* Carrega as plantas do ficheiro JSON */

//Algoritmo para ordenar os dados do ficheiro JSON
function compareStrings(a, b) {

  a = a.toLowerCase();
  b = b.toLowerCase();

  return (a < b) ? -1 : (a > b) ? 1 : 0;
}

//função assicrona que carrega as plantas do JSON 
async function carregarPlantas() {
    const resposta = await fetch('../Conteudos/plantas.json');
    plantas_db = await resposta.json();
    //ordena as plantas do ficheiro JSON
    plantas_db.sort(function(a, b) {
        return compareStrings(a["especie"], b["especie"]);
    })
}

async function configuracoesInicias(){
    await carregarPlantas(); //espera que as plantas sejam carregadas
    carregaPlantas();
}


//Função que carrega as plantas todas que estão guardadas no localstorage
function carregaPlantas(){
    let plantas = JSON.parse(localStorage.getItem("plantas")) || [];
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada

    let plantas_user = plantas.filter(p => p.id_utilizador == user_atual.id);    

    for(let i = 0; i < plantas_user.length; i++){
        //cria a div para a planta e adiciona a classe de estilo
        const entradaLista = document.createElement("div"); 
        entradaLista.classList.add("planta");
        entradaLista.addEventListener("click", function(){
            detalhesPlanta(plantas_user[i].id);
        });

        //cria os elementos com as informações da planta
        const nomePlanta = document.createElement("span");
        nomePlanta.textContent = "Nome: " + plantas_user[i].nome;
        const fotoPlanta = document.createElement("img");
        fotoPlanta.src = `../Imagens/Plantas/${plantas_user[i].foto}`;
        const especiePlanta = document.createElement("span");
        especiePlanta.textContent = "Espécie: " + plantas_user[i].especie;
        const estadoRega = document.createElement("span");
        estadoRega.textContent = "Rega: " + plantas_user[i].estado_rega + "%"; /*Adcionei agr dps mudasse*/
        const estadoLuz = document.createElement("span");
        estadoLuz.textContent = "Luz: " + plantas_user[i].estado_luz + "%"; /*Adcionei agr dps mudasse*/
        const estadoFertilizante = document.createElement("span");
        estadoFertilizante.textContent = "Fertilizante: " + plantas_user[i].estado_fertilizante + "%"; /*Adcionei agr dps mudasse*/

        //cria a div dos botões
        const divBotoes = document.createElement("div");

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent="Eliminar";
        btnEliminar.classList.add("btn_planta");
        btnEliminar.addEventListener("click", function(event) {
            event.stopPropagation(); // evita abrir o popup da info
            mostrarDialogParaEliminar(plantas_user[i].id);
        });

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.classList.add("btn_planta");
        btnEditar.addEventListener("click", function(event) {
            event.stopPropagation(); // evita abrir o popup da info
            mostrarDialogParaEditar(plantas_user[i].id);
        });

        //adiciona os botões à div de botões
        divBotoes.appendChild(btnEditar);
        divBotoes.appendChild(btnEliminar);
        divBotoes.classList.add("grupo_botoes");

        //adiciona à div da planta
        entradaLista.appendChild(nomePlanta);
        entradaLista.appendChild(fotoPlanta);
        entradaLista.appendChild(especiePlanta);
        entradaLista.appendChild(estadoRega); /*Adcionei agr dps mudasse*/ 
        entradaLista.appendChild(estadoLuz); /*Adcionei agr dps mudasse*/ 
        entradaLista.appendChild(estadoFertilizante); /*Adcionei agr dps mudasse*/ 

        entradaLista.appendChild(divBotoes);

        //adiciona à div principal
        document.getElementById(LISTA_PLANTAS).appendChild(entradaLista);
    }
}

//Função responsável por remover uma planta
function removerPlanta(id){
    let plantas = JSON.parse(localStorage.getItem("plantas"));
    let id_eliminar = plantas.findIndex(p => p.id == id)
    plantas.splice(id_eliminar,1); //remove o id
    localStorage.setItem("plantas", JSON.stringify(plantas));

    location.reload(); //atualiza a página
}

//Função responsável por editar o nome de uma planta
function editarPlanta(id){
    let plantas = JSON.parse(localStorage.getItem("plantas"));
    plantas[id].nome = document.getElementById(TXT_EDITAR_NOME).value;
    plantas[id].especie = document.getElementById(SLC_EDITAR_ESPECIE).value;
    plantas[id].foto = plantas_db.find(pd => plantas[id].especie == pd.especie).imagem;

    localStorage.setItem("plantas", JSON.stringify(plantas));
}

//Função que mostra uma dialog de confirmação para eliminar a planta
function mostrarDialogParaEliminar(id){
    let dialog_eliminar = document.getElementById(DIALOG_ELIMINAR);

    //Aqui não é feita a criação de uma nova lista, porque para a chamada desta função deve existir uma entrada no localstorage
    let plantas = JSON.parse(localStorage.getItem("plantas"));

    let planta = plantas.find(p => p.id == id);

    let spanMensagem = document.createElement("span");
    spanMensagem.textContent = "Tem a certeza que quer eliminar " + planta.nome + "?"; 

    const divBotoes = document.createElement("div");
    const btnConfirmar = document.createElement("button");
    btnConfirmar.addEventListener("click", function(){
        removerPlanta(id);
    });
    btnConfirmar.textContent = "Sim";
    btnConfirmar.classList.add("btn_confirmar");
    const btnNegar = document.createElement("button");
    btnNegar.addEventListener("click", fecharDialogEliminar);
    btnNegar.textContent = "Não";
    btnNegar.classList.add("btn_negar");

    divBotoes.appendChild(btnConfirmar);
    divBotoes.appendChild(btnNegar);

    dialog_eliminar.appendChild(spanMensagem);
    dialog_eliminar.appendChild(divBotoes);

    dialog_eliminar.showModal();
}

//Função que mostra uma dialog de form para editar a planta
function mostrarDialogParaEditar(id){
    let dialog_editar = document.getElementById(DIALOG_EDITAR);
    let btnEditar = document.getElementById(BTN_EDITAR);
    let plantas = JSON.parse(localStorage.getItem("plantas"));

    let slc_especie = document.getElementById(SLC_EDITAR_ESPECIE);

    let id_editar = plantas.findIndex(p => p.id == id)

    btnEditar.addEventListener("click", function(){
        editarPlanta(id_editar);
    });

    for(let i = 0; i < plantas_db.length; i++) {
        const option = document.createElement("option");
        option.value = plantas_db[i].especie;
        option.textContent = plantas_db[i].especie;
        slc_especie.appendChild(option)
    }

    slc_especie.value = plantas.find(p => p.id == id).especie;

    let btnCancelarEditar = document.getElementById(BTN_CANCELAR_EDITAR);  
    btnCancelarEditar.addEventListener("click", fecharDialogEditar);

    //Aqui não é feita a criação de uma nova lista, porque para a chamada desta função deve existir uma entrada no localstorage
    document.getElementById(TXT_EDITAR_NOME).value = plantas[id_editar].nome;

    dialog_editar.showModal();
}

//Esta função fecha a dialog de eliminar
function fecharDialogEliminar(){
    const dialog = document.getElementById(DIALOG_ELIMINAR);
    let ultimoFilho = dialog.lastElementChild;

    while(ultimoFilho){
        dialog.removeChild(ultimoFilho);
        ultimoFilho = dialog.lastElementChild;
    }

    dialog.close();
}

//Esta função fecha a dialog de editar
function fecharDialogEditar(){
    const dialog_editar = document.getElementById(DIALOG_EDITAR);
    dialog_editar.close();
}

//Esta função mostra uma dialog com detalhes da planta
let intervalDetalhes = null;

function detalhesPlanta(id){
    const dialog = document.getElementById(DIALOG_INFORMACOES);
    const planta = JSON.parse(localStorage.getItem("plantas")).find(p => p.id == id);

    // atribuição inicial (mantém foto, nome, espécie)
    document.getElementById(IMG_INFO).src = `../Imagens/Plantas/${planta.foto}`;
    document.getElementById(NOME_INFO).textContent = planta.nome;
    document.getElementById(ESPECIE_INFO).textContent = planta.especie;

    // primeira atualização dos estados
    atualizarPopupEstados(id);

    // botões
    document.getElementById(BTN_REGAR).addEventListener("click", () => regarPlanta(id));
    document.getElementById(BTN_FERTILIZAR).addEventListener("click", () => fertilizaPlanta(id));

    dialog.showModal();

    intervalDetalhes = setInterval(() => atualizarPopupEstados(id), 3000);
}

function atualizarPopupEstados(id){
    const planta = JSON.parse(localStorage.getItem("plantas")).find(p => p.id == id);
    if (!planta) return;

    document.getElementById(LUZ_INFO).textContent = planta.estado_luz;
    document.getElementById(AGUA_INFO).textContent = planta.estado_rega;
    document.getElementById(FERTILIZANTE_INFO).textContent = planta.estado_fertilizante;
}

function fechaDialogDetalhes(){
    const dialog = document.getElementById(DIALOG_INFORMACOES);
    dialog.close();

    // parar o intervalo quando fecha
    if (intervalDetalhes) {
        clearInterval(intervalDetalhes);
        intervalDetalhes = null;
    }
}


//Esta função vai "destroir" a página das plantas
function destroiCarregamento(){
    const lista = document.getElementById(LISTA_PLANTAS);
    let ultimoFilho = lista.lastElementChild;

    //clona o <a> já que ele vai ser removido
    const aManter = document.getElementById("a_adicionar");
    const clone = aManter.cloneNode(true)

    while(ultimoFilho){
        lista.removeChild(ultimoFilho);
        ultimoFilho = lista.lastElementChild;
    }

    lista.append(clone); //volta a meter o clone do a
}

// Esta função rega a planta
function regarPlanta(id){
    let plantas = JSON.parse(localStorage.getItem("plantas"));
    let planta = plantas.find(p => p.id == id);
    planta.estado_rega = 100;

    // Resetar flags de notificação da rega
    if (planta.notifFlags && planta.notifFlags.estado_rega) {
        planta.notifFlags.estado_rega = { limiar50: false, limiar20: false, limiar0: false };
    }

    localStorage.setItem("plantas", JSON.stringify(plantas));    
    recarregaPopUpInfos(id);
}

// Esta função coloca fertilizante na planta
function fertilizaPlanta(id){
    let plantas = JSON.parse(localStorage.getItem("plantas"));
    let planta = plantas.find(p => p.id == id);
    planta.estado_fertilizante = 100;

    // Resetar flags de notificação do fertilizante
    if (planta.notifFlags && planta.notifFlags.estado_fertilizante) {
        planta.notifFlags.estado_fertilizante = { limiar50: false, limiar20: false, limiar0: false };
    }

    localStorage.setItem("plantas", JSON.stringify(plantas)); 
    recarregaPopUpInfos(id);
}


//Função auxiliar para não repetir código de recarga
function recarregaPopUpInfos(id){
    fechaDialogDetalhes();
    destroiCarregamento();
    carregaPlantas();
    detalhesPlanta(id);
}