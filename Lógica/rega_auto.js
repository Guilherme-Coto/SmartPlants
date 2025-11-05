"use strict";

import { Rega } from "../Modelos/Rega.js";


document.addEventListener('DOMContentLoaded', () => {

  //elementos das definicoes
  const radioSim = document.getElementById('rega_sim');
  const radioNao = document.getElementById('rega_nao');
  const btnNovaRega = document.getElementById('btn_nova_rega');

  //elementos do popup
  const popup = document.querySelector('.pop_up');
  const btnCancelar = document.querySelector('.cancelar');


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
      if (!btnNovaRega.disabled && popup) { //se for true, torna o popup visivel
        popup.classList.add('active');
      }
  });

   //event listeners para o botao cancelar, no popup
  btnCancelar.addEventListener('click', (e) => {
        e.preventDefault(); //previne o comportamento default do botao, pra nao haver reload da pagina
        if (popup) popup.classList.remove('active'); //se for true, o popup deixa de ser visivel
  });

})

  


