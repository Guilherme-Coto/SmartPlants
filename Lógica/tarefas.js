"use strict";

import { Tarefa } from "../Modelos/Tarefa.js";


document.addEventListener('DOMContentLoaded', () => {

    //botao para adicionar tarefa
    const btnNovaTarefa = document.getElementById('btn_nova_tarefa');
    const listaTarefa = document.getElementById('lista_tarefa');

    //elementos do dialog adicionar
    const dialogTarefa = document.getElementById('dialog_tarefa');
    const btnCancelarTarefa = document.getElementById('btn_cancelar_tarefa');
    const formTarefa = document.getElementById('form_tarefa');
    const plantasOpcoesTarefa = document.getElementById('plantas_opcoes_tarefa')

    //elementos do dialog eliminar 
    const dialogEliminarTarefa = document.getElementById('dialog_eliminar_tarefa');
    const btnConfirmarEliminarTarefa = document.getElementById('btn_confirmar_eliminar_tarefa');
    const btnCancelarEliminarTarefa = document.getElementById('btn_cancelar_eliminar_tarefa');

    let tarefas = []; //array de todas as tarefas
    let tarefaEliminar = null; //var da tarefa a ser eliminada
    let tarefaEditar = null; //var da tarefa a ser editada

    if (!localStorage.getItem("contador_tarefas")){//inicializa contador de tarefas caso ainda nao exista
    localStorage.setItem("contador_tarefas", "0");
    }


    //event listeners para o botao nova tarefa
    btnNovaTarefa.addEventListener('click', (e) => {
        e.preventDefault();//previne o comportamento default do botao, pra nao haver reload da pagina
        tarefaEditar = null;//garante que nao ta a editar uma rega
        formTarefa.reset();//faz reset das opcoes, para ter a certeza que esta limpo
        dialogTarefa.showModal();
      }
    );

    //event listeners para o botao cancelar adicionar rega
    btnCancelarTarefa.addEventListener('click', (e) => {
        e.preventDefault();
        dialogTarefa.close();//fecha sem guardar tarefa
        tarefaEditar = null;
    });

    //event listeners para o botao guardar/submit
    formTarefa.addEventListener('submit', (e) => {
        e.preventDefault(); // evita reload, mas mantem validação automática
        if (tarefaEditar){//se houver tarefa a editar 
        guardarTarefaEditada();
        }
        else{
        adicionarTarefa();//chama funcao prar adicionar nova tarefa caso nao haja um problema com a validacao
        }
    });


    //event listeners para o botao sim eliminar tarefa
    btnConfirmarEliminarTarefa.addEventListener("click", () =>{
        let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
        const chave = `tarefas_${user_atual.id}`;

        if (tarefaEliminar){
            tarefas = tarefas.filter(t => t.id !== tarefaEliminar.id); //rescrever o array tarefas, apenas com as terefas que nao tem o id da tarefa a eliminar
            
            localStorage.setItem(chave, JSON.stringify(tarefas));//atualiza na local storage o novo array
            
            listaTarefa.innerHTML = "";//limpa a lista no html

            
            tarefas.forEach(r => mostrarTarefasLista(r))//volta a escrever as tarefas nao apagadas
        }

        dialogEliminarTarefa.close();
        tarefaEliminar = null;

    });

    //event listeners para o botao nao eliminar tarefa
    btnCancelarEliminarTarefa.addEventListener("click", ()=>{
        dialogEliminarTarefa.close()
        tarefaEliminar=null;
    });









    function carregarPlantasTarefa(){
        let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
    
        plantasOpcoesTarefa.innerHTML=""; //limpa as opcoes antigas pra rescrever novas caso haja alguma alteracao nas plantas

        let plantasRega = JSON.parse(localStorage.getItem("plantas")) || []; //vai buscar as plantas a local storage, caso ainda nao tenha plantas cria um array vazio
        plantasRega = plantasRega.filter(pr => pr.id_utilizador == user_atual.id);

        if (plantasRega.length === 0){ //se nao houver nenhuma planta ainda
        const opcao = document.createElement("option");
        opcao.textContent = "Nenhuma planta adicionada, tens que adicionar uma planta para criares uma tarefa" //cria uma opcao com este aviso
        opcao.disabled = true;//opcao eh disabled pq nao eh uma planta
        plantasOpcoesTarefa.appendChild(opcao);//adiciona a option ao html
        return;
        }
        else{
        plantasRega.forEach(planta => {
            const opcao2=document.createElement("option");//cria uma opcao para cada planta
            opcao2.value = planta.nome; //pega no valor
            opcao2.textContent = planta.nome;//escreve o nome da planta na opcao
            plantasOpcoesTarefa.appendChild(opcao2);//adiciona a option ao html
            
        });
        }

    }



    











    function adicionarTarefa(){
        let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
        const chave = `tarefas_${user_atual.id}`;
    
        let tarefasUser = JSON.parse(localStorage.getItem(chave)) || [];
    
        //valores recebidos pela dialogbox
        let nomeTarefaSelecionado = document.getElementById('nome_tarefa').value.trim();
        let descricaoTarefaSelecionado = document.getElementById('descricao_tarefa').value.trim();
        let plantaSelecionadas =  Array.from(plantasOpcoesTarefa.selectedOptions).map(opt => opt.value);
        let diaTarefaSelecionada = document.getElementById('dia_tarefa').value; 
        let horaTarefaSelecionada = document.getElementById('hora_tarefa').value; 
    
        
        const idTarefa = parseInt(localStorage.getItem("contador_tarefas") || "0") + 1;
        localStorage.setItem("contador_tarefas", idTarefa); //contador para cada tarefa ter um id diferente
    
        let tarefa = new Tarefa(idTarefa, nomeTarefaSelecionado, descricaoTarefaSelecionado, plantaSelecionadas, diaTarefaSelecionada, horaTarefaSelecionada, user_atual.id);//cria um objeto novo tarefa
    
        tarefasUser.push(tarefa); //coloca a nova tarefa no array tarefas
    
        localStorage.setItem(chave, JSON.stringify(tarefasUser)); //coloca na local storage
    
        tarefas = tarefasUser;
    
        mostrarTarefasLista(tarefa); //chama funcao mostrarTarefasLista
    
        formTarefa.reset();//reset as opcoes do formulario
    
        dialogTarefa.close(); //fecha o dialogbox
    
    }

    function mostrarTarefasLista(tarefa){

        const tarefaDiv = document.createElement("div");
        tarefaDiv.classList.add("tarefa_item");
        listaTarefa.appendChild(tarefaDiv);

        const nomeTarefaSpan = document.createElement("span");
        nomeTarefaSpan.textContent = tarefa.nome;
        tarefaDiv.appendChild(nomeTarefaSpan);

        const descricaoTarefaSpan = document.createElement("span");
        descricaoTarefaSpan.textContent = tarefa.descricao;
        tarefaDiv.appendChild(descricaoTarefaSpan)

        const plantaTarefaSpan = document.createElement("span");
        plantaTarefaSpan.textContent = `Plantas: ${tarefa.planta.join(",")}`;
        tarefaDiv.appendChild(plantaTarefaSpan)

        const concluirAteSpan = document.createElement("span");
        concluirAteSpan.textContent = "Concluir até: ";
        tarefaDiv.appendChild(concluirAteSpan);

        const diaTarefaSpan = document.createElement("span");
        diaTarefaSpan.textContent= `Dia: ${tarefa.dia}`;
        tarefaDiv.appendChild(diaTarefaSpan);

        const horaTarefaSpan = document.createElement("span");
        horaTarefaSpan.textContent= `Horas: ${tarefa.hora}`;
        tarefaDiv.appendChild(horaTarefaSpan);

    
        const divBotoesTarefa = document.createElement("div");
        divBotoesTarefa.classList.add("grupo_botoes_tarefa");
        tarefaDiv.appendChild(divBotoesTarefa);

        const btnEditarTarefa = document.createElement("button");
        btnEditarTarefa.textContent = "Editar";
        divBotoesTarefa.appendChild(btnEditarTarefa);

        const btnEliminarTarefa = document.createElement("button");
        btnEliminarTarefa.textContent = "Eliminar";
        divBotoesTarefa.appendChild(btnEliminarTarefa);

        
        //os event listeners sao aqui pq foram criados dentro da funcao

        btnEditarTarefa.classList.add("btn_tarefa");
        btnEditarTarefa.addEventListener("click", () => { 
            editarTarefa(tarefa);
        });
        

        btnEliminarTarefa.classList.add("btn_tarefa");
        btnEliminarTarefa.addEventListener("click", () => {
            eliminarTarefa(tarefa);
        });
    }

    function carregarTarefas(){
        let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
        const chave = `tarefas_${user_atual.id}`;

        tarefas = JSON.parse(localStorage.getItem(chave)) || [];
        listaTarefa.innerHTML = "";

    
        tarefas.forEach(r => mostrarTarefasLista(r));//mostra no html todas as tarefas guardadas
    }

    function editarTarefa(tarefa){
        tarefaEditar=tarefa;//guarda a tarefa a ser editada

        //preenche o dialogbox com as opcoes selcionadas pra esta tarefa 
        document.getElementById('nome_tarefa').value = tarefa.nome;
        document.getElementById('descricao_tarefa').value = tarefa.descricao;
        Array.from(plantasOpcoesTarefa.options).forEach(opcao => {opcao.selected = tarefa.planta.includes(opcao.value);});
        document.getElementById('dia_tarefa').value = tarefa.dia;
        document.getElementById('hora_tarefa').value = tarefa.hora;
        
        
        dialogTarefa.showModal();


    }


    function guardarTarefaEditada(){
        let user_atual = JSON.parse(localStorage.getItem("user_atual")); //utilizador com a sessão iniciada
        const chave = `tarefas_${user_atual.id}`;


        //guarda e atualiza os valores alterados na edicao da tarefa
        tarefaEditar.nome = document.getElementById('nome_tarefa').value.trim();
        tarefaEditar.descricao = document.getElementById('descricao_tarefa').value.trim();
        tarefaEditar.planta =  Array.from(plantasOpcoesTarefa.selectedOptions).map(opt => opt.value);
        tarefaEditar.dia = document.getElementById('dia_tarefa').value;
        tarefaEditar.hora = document.getElementById('hora_tarefa').value; 

        //atualiza no array das tarefas na local storage
        localStorage.setItem(chave, JSON.stringify(tarefas));

        //limpa e rescreve a lista no html
        listaTarefa.innerHTML = "";
        tarefas.forEach(r => mostrarTarefasLista(r));
        

    //fecha e faz reset ao dialog
        dialogTarefa.close();
        formTarefa.reset();

        tarefaEditar = null;//limpa a var  tarefa editar
    }

    function eliminarTarefa(tarefa){
        tarefaEliminar = tarefa;
        dialogEliminarTarefa.showModal();

    }


    carregarPlantasTarefa();
    carregarTarefas();



});
