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


  let regas = []; //array de todas as regas
  let regaEliminar = null; //var da rega a ser eliminada
  let regaEditar = null; //var da rega a ser editada

  if (!localStorage.getItem("contador_regas")){//inicializa contador de regas caso ainda nao exista
    localStorage.setItem("contador_regas", "0");
  }

  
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
      btnNovaRega.disabled = !radioSim.checked;  // muda o estado do botao, se o botao sim, nao tiver checked o botao fica disabled
  }

  //event listeners para os botoes sim e nao
  radioSim.addEventListener('change', atualizarEstado);
  radioNao.addEventListener('change', atualizarEstado);


  //event listeners para o botao nova rega
  btnNovaRega.addEventListener('click', (e) => {
      e.preventDefault();//previne o comportamento default do botao, pra nao haver reload da pagina
      regaEditar = null;//garante que nao ta a editar uma rega
      formRega.reset();//faz reset das opcoes, para ter a certeza que esta limpo
      dialogRega.showModal();
      }
  );

   //event listeners para o botao cancelar adicionar rega
  btnCancelar.addEventListener('click', (e) => {
      e.preventDefault();
      dialogRega.close();//fecha sem guardar rega
      regaEditar = null;
  });

  //event listeners para o botao guardar/submit
  formRega.addEventListener('submit', (e) => {
    e.preventDefault(); // evita reload, mas mantem validação automática
    const diasSelecionados = document.querySelectorAll('input[type="checkbox"]:checked');
    if (diasSelecionados.length === 0) {
      alert("Erro, selecione pelo menos um dia da semana para a rega");
      return;
    }
    if (regaEditar){//se houver rega a editar 
      guardarRegaEditada();
    }
    else{
    adicionarRega();//chama funcao prar adicionar nova rega caso nao haja um problema com a validacao
    }
  });

  //event listeners para o botao sim eliminar rega
  btnConfirmarEliminar.addEventListener("click", () =>{
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    const chave = `regas_${user_atual.id}`;

    if (regaEliminar){
      regas = regas.filter(r => r.id !== regaEliminar.id); //rescrever o array regas, apenas com as regas que nao tem o id da rega a eliminar
      
      localStorage.setItem(chave, JSON.stringify(regas));//atualiza na local storage o novo array
      
      listaRega.innerHTML = "";//limpa a lista no html

    
      regas.forEach(r => mostrarRegasLista(r))//volta a escrever as regas nao apagadas
    }

    dialogEliminar.close();
    regaEliminar = null;

  });




  //event listeners para o botao nao eliminar rega
  btnCancelarEliminar.addEventListener("click", ()=>{
    dialogEliminar.close()
    regaEliminar=null;
  });




  function carregarPlantasRega(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
  
    plantasOpcoesRega.innerHTML=""; //limpa as opcoes antigas pra rescrever novas caso haja alguma alteracao nas plantas

    let plantasRega = JSON.parse(localStorage.getItem("plantas")) || []; //vai buscar as plantas a local storage, caso ainda nao tenha plantas cria um array vazio
    plantasRega = plantasRega.filter(pr => pr.id_utilizador == user_atual.id);

    if (plantasRega.length === 0){ //se nao houver nenhuma planta ainda
      const opcao = document.createElement("option");
      opcao.textContent = "Nenhuma planta adicionada, tens que adicionar uma planta para criares uma rega automática" //cria uma opcao com este aviso
      opcao.disabled = true;//opcao eh disabled pq nao eh uma planta
      plantasOpcoesRega.appendChild(opcao);//adiciona a option ao html
      return;
    }else{
      plantasRega.forEach(planta => {
        const opcao2=document.createElement("option");//cria uma opcao para cada planta
        opcao2.value = planta.nome; //pega no valor
        opcao2.textContent = planta.nome;//escreve o nome da planta na opcao
        plantasOpcoesRega.appendChild(opcao2);//adiciona a option ao html
        
      });
    }

  }


  function adicionarRega(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    const chave = `regas_${user_atual.id}`;

    let regasUser = JSON.parse(localStorage.getItem(chave)) || [];

    //valores recebidos pela dialogbox
    let nomeRegaSelecionado = document.getElementById('nome_rega').value.trim();
    let plantaSelecionadas =  Array.from(plantasOpcoesRega.selectedOptions).map(opt => opt.value);
    let diaSelecionado = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(chk => chk.value);
    let horaSelecionada = document.getElementById('hora_rega').value; 

    let contadorChave = `contador_regas${user_atual.id}`;
    const idRega = parseInt(localStorage.getItem("contador_regas") || "0") + 1;
    localStorage.setItem("contador_regas", idRega); //contador para cada rega ter um id diferente

    let rega = new Rega(idRega, nomeRegaSelecionado, plantaSelecionadas, diaSelecionado, horaSelecionada, user_atual.id);//cria um objeto novo rega

    regasUser.push(rega); //coloca a nova rega no array regas

    localStorage.setItem(chave, JSON.stringify(regasUser)); //coloca na local storage

    regas = regasUser;

    mostrarRegasLista(rega); //chama funcao mostrarRegasLista

    formRega.reset();//reset as opcoes do formulario

    dialogRega.close(); //fecha o dialogbox

  }

  function mostrarRegasLista(rega){

    const regaDiv = document.createElement("div");
    regaDiv.classList.add("rega-item");
    listaRega.appendChild(regaDiv);

    const nomeSpan = document.createElement("span");
    nomeSpan.textContent = rega.nome;
    regaDiv.appendChild(nomeSpan);

    const diaSpan = document.createElement("span");
    diaSpan.textContent= `Dias: ${rega.dia.join(",")}`;
    regaDiv.appendChild(diaSpan);

    const horaSpan = document.createElement("span");
    horaSpan.textContent= `Horas: ${rega.hora}`;
    regaDiv.appendChild(horaSpan);

    const plantaSpan = document.createElement("span");
    plantaSpan.textContent= `Plantas: ${rega.planta.join(", ")}`;
    regaDiv.appendChild(plantaSpan);


    const divBotoes = document.createElement("div");
    divBotoes.classList.add("grupo_botoes");
    regaDiv.appendChild(divBotoes);

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    divBotoes.appendChild(btnEditar);

    btnEditar.classList.add("btn_rega");
    btnEditar.addEventListener("click", () => { 
      editarRega(rega);
    });

    //os event listeners sao aqui pq foram criados dentro da funcao

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    divBotoes.appendChild(btnEliminar);

    btnEliminar.classList.add("btn_rega");
    btnEliminar.addEventListener("click", () => {
      eliminarRega(rega)
    });



  }


  function carregarRegas(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    const chave = `regas_${user_atual.id}`;

    regas = JSON.parse(localStorage.getItem(chave)) || [];
    listaRega.innerHTML = "";

  
    regas.forEach(r => mostrarRegasLista(r));//mostra no html todas as regas guardadas
  }

  function editarRega(rega){
    regaEditar=rega;//guarda a rega a ser editada

    //preenche o dialogbox com as opcoes selcionadas pra esta rega 
    document.getElementById('nome_rega').value = rega.nome;
    document.getElementById('hora_rega').value = rega.hora;
    Array.from(plantasOpcoesRega.options).forEach(opcao => {
    opcao.selected = rega.planta.includes(opcao.value);});
    document.querySelectorAll('input[type="checkbox"]').forEach(chk => {
    chk.checked = rega.dia.includes(chk.value);});

    
    dialogRega.showModal();


  }


  function guardarRegaEditada(){
    let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    const chave = `regas_${user_atual.id}`;


    //guarda e atualiza os valores alterados na edicao da rega
    regaEditar.nome = document.getElementById('nome_rega').value.trim();
    regaEditar.planta =  Array.from(plantasOpcoesRega.selectedOptions).map(opt => opt.value);
    regaEditar.dia = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(chk => chk.value);
    regaEditar.hora = document.getElementById('hora_rega').value; 

    //atualiza no array das regas na local storage
    localStorage.setItem(chave, JSON.stringify(regas));

    //limpa e rescreve a lista no html
    listaRega.innerHTML = "";
    regas.forEach(r => mostrarRegasLista(r));
    

  //fecha e faz reset ao dialog
    dialogRega.close();
    formRega.reset();

    regaEditar = null;//limpa a var  rega editar
  }

  function eliminarRega(rega){
    regaEliminar = rega;
    dialogEliminar.showModal();

  }


  carregarPlantasRega();
  carregarRegas();


});
