"use strict";

import { Rega } from "../Modelos/Rega.js";


document.addEventListener('DOMContentLoaded', () => {

  //elementos das definicoes
  const radioSim = document.getElementById('rega_sim');
  const radioNao = document.getElementById('rega_nao');
  const btnNovaRega = document.getElementById('btn_nova_rega');

  //elementos do dialog
  const dialogRega = document.querySelector('#dialog_rega');
  const btnCancelar = document.querySelector('#btn_cancelar_rega');



  //o botao da nova rega comeca disabled
  btnNovaRega.disabled = true;

  //funcao que muda o estado do botao, se sim nao tiver checked o botao fica disabled
  function atualizarEstado() {
      btnNovaRega.disabled = !radioSim.checked;
  }

  //event listeners para os botoes sim e nao
  radioSim.addEventListener('change', atualizarEstado);
  radioNao.addEventListener('change', atualizarEstado);


  //event listeners para o botao nova rega
  btnNovaRega.addEventListener('click', (e) => {
      e.preventDefault(); //previne o comportamento default do botao, pra nao haver reload da pagina
      dialogRega.showModal();
      }
  );

   //event listeners para o botao cancelar, no popup
  btnCancelar.addEventListener('click', (e) => {
        e.preventDefault(); //previne o comportamento default do botao, pra nao haver reload da pagina
        dialogRega.close();
  });

});
