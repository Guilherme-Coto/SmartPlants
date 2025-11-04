document.addEventListener('DOMContentLoaded', () => {

  const radioSim = document.getElementById('rega_sim');
  const radioNao = document.getElementById('rega_nao');
  const btnNovaRega = document.getElementById('btn_nova_rega');
  
  const popup = document.querySelector('.pop_up');
  const btnCancelar = document.querySelector('.cancelar');



  btnNovaRega.disabled = true;


  radioSim.addEventListener('change', atualizarEstado);
  radioNao.addEventListener('change', atualizarEstado);


  btnNovaRega.addEventListener('click', (e) => {
    e.preventDefault();
    if (!btnNovaRega.disabled && popup) {
      popup.classList.add('active');
    }
  });


  if (btnCancelar) {
    btnCancelar.addEventListener('click', (e) => {
      e.preventDefault();
      if (popup) popup.classList.remove('active');
    });
  }


  function atualizarEstado() {
    btnNovaRega.disabled = !radioSim.checked;
  }
});