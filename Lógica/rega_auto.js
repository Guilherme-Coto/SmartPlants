"use strict";

import { Rega } from "../Modelos/Rega.js";


document.addEventListener('DOMContentLoaded', () => {

  

  //elementos das definicoes
  const radioSim = document.getElementById('rega_sim');
  const radioNao = document.getElementById('rega_nao');
  const btnNovaRega = document.getElementById('btn_nova_rega');
  const listaRega = document.getElementById('lista_rega');

  //elementos do dialog adicionar
  const dialogRega = document.getElementById('dialog_rega');
  const btnCancelar = document.getElementById('btn_cancelar_rega');
  const formRega = document.getElementById('form_rega');
  const plantasOpcoesRega = document.getElementById('plantas_opcoes_rega')


  //elementos do dialog eliminar 
  const dialogEliminar = document.getElementById('dialog_eliminar_rega');
  const btnConfirmarEliminar = document.getElementById('btn_confirmar_eliminar');
  const btnCancelarEliminar = document.getElementById('btn_cancelar_eliminar');


  let regas = [];
  let regaEliminar = null;

  //
  const estadoGuardado = localStorage.getItem("rega_automatica");//estado guardado (sim, nao ou null) na local storage, para nao mudar quando se sai da pagina
  if (estadoGuardado === "sim") {
    radioSim.checked = true;
    btnNovaRega.disabled = false;
  } else if (estadoGuardado === "nao") {
    radioNao.checked = true;
    btnNovaRega.disabled = true;
  } else {
    // nenhum estado guardado, null entao o botao fica disabled
    btnNovaRega.disabled = true;
  }


  function atualizarEstado() {
      const estado = radioSim.checked ? "sim" : "nao";
      localStorage.setItem("rega_automatica", estado);
      btnNovaRega.disabled = !radioSim.checked;  // muda o estado do botao, se sim nao tiver checked o botao fica disabled
  }

  //event listeners para os botoes sim e nao
  radioSim.addEventListener('change', atualizarEstado);
  radioNao.addEventListener('change', atualizarEstado);


  //event listeners para o botao nova rega
  btnNovaRega.addEventListener('click', (e) => {
      e.preventDefault();//previne o comportamento default do botao, pra nao haver reload da pagina
      dialogRega.showModal();
      }
  );

   //event listeners para o botao cancelar adicionar rega
  btnCancelar.addEventListener('click', (e) => {
      e.preventDefault();
      dialogRega.close();
  });

  //event listeners para o botao guardar/submit
  formRega.addEventListener('submit', (e) => {
    e.preventDefault(); // evita reload, mas mantém validação automática
    const diasSelecionados = document.querySelectorAll('input[type="checkbox"]:checked');
    if (diasSelecionados.length === 0) {
      alert("Erro, selecione pelo menos um dia da semana para a rega");
      return;
    }
    adicionarRega();
  });

  //event listeners para o botao sim eliminar rega
  btnConfirmarEliminar.addEventListener("click", () =>{
    if (regaEliminar){
      regas = regas.filter(r => r.id !== regaEliminar.id); //rescrever o array regas, apenas com as regas que nao tem o id da rega a eliminar
      localStorage.setItem("regas", JSON.stringify(regas));

    // limpa a lista visível
    listaRega.innerHTML = "";

    // redesenha a lista atualizada
    regas.forEach(r => mostrarRegasLista(r))
    }

    dialogEliminar.close();
    regaParaEliminar = null;

  });




  //event listeners para o botao nao eliminar rega
  btnCancelarEliminar.addEventListener("click", ()=>{
    dialogEliminar.close()
    regaEliminar=null;
  });




  function carregarPlantasRega(){

    plantasOpcoesRega.innerHTML=""; //limpa as opcoes antigas pra rescrever novas caso haja alguma alteracao nas plantas

    const plantasRega = JSON.parse(localStorage.getItem("plantas")) || []; //vai buscar as plantas a local storage, caso ainda nao tenha plantas cria um array vazio

    if (plantasRega.length === 0){ //se nao houver nenhuma planta ainda
      const opcao = document.createElement("option");
      opcao.textContent = "Nenhuma planta adicionada, tens que adicionar uma planta para criares uma rega automática" //cria uma opcao com este aviso
      opcao.disabled = true;//opcao eh disabled pq nao eh uma planta
      plantasOpcoesRega.appendChild(opcao);//adiciona a option ao html
      return;
    }else{
      plantasRega.forEach(planta => {
        const opcao2=document.createElement("option");
        opcao2.value = planta.nome;
        opcao2.textContent = planta.nome;
        plantasOpcoesRega.appendChild(opcao2);
        
      });
    }

  }


  function adicionarRega(){
    //valores recebidos pela dialogbox
    let nomeRegaSelecionado = document.getElementById('nome_rega').value.trim();
    let plantaSelecionadas =  Array.from(plantasOpcoesRega.selectedOptions).map(opt => opt.value);
    let diaSelecionado = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(chk => chk.value);
    let horaSelecionada = document.getElementById('hora_rega').value; 


    let rega = new Rega(nomeRegaSelecionado, plantaSelecionadas, diaSelecionado, horaSelecionada);

    regas.push(rega);

    localStorage.setItem("regas", JSON.stringify(regas));


    mostrarRegasLista(rega);

    formRega.reset();

    dialogRega.close();

  }

  function mostrarRegasLista(rega){

    const regaDiv = document.createElement("div");
    regaDiv.classList.add("rega-item");

    const nomeSpan = document.createElement("span");
    nomeSpan.textContent = rega.nome;

    const divBotoes = document.createElement("div");
    divBotoes.classList.add("grupo_botoes");

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.classList.add("btn_rega");
    btnEditar.addEventListener("click", () => {
      console.log("Editar rega:", rega.nome);
    });


    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btn_rega");
    btnEliminar.addEventListener("click", () => {
      eliminarRega(rega)
    });

    divBotoes.appendChild(btnEditar);
    divBotoes.appendChild(btnEliminar);

    regaDiv.appendChild(nomeSpan);
    regaDiv.appendChild(divBotoes);

    listaRega.appendChild(regaDiv);

  }


  function carregarRegas(){
    const regasGuardadas = JSON.parse(localStorage.getItem("regas")) || [];
    regas = regasGuardadas;
    regas.forEach(r => mostrarRegasLista(r));
  }

  function editarRega(rega){

  }

  function eliminarRega(rega){
    regaEliminar = rega;
    dialogEliminar.showModal();

  }

  carregarPlantasRega();
  carregarRegas();


});
