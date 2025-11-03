//elementos a buscar na pagina html
const radioSim = document.getElementById('rega_sim');
const radioNao = document.getElementById('rega_nao');
const btnNovaRega = document.getElementById('btn_nova_rega');

btnNovaRega.disabled=true;

radioSim.addEventListener('change', mudarTipoRega);
radioNao.addEventListener('change', mudarTipoRega);




function abrirPopupRega(){
}

function mudarTipoRega(){
    if (radioSim.checked){
        btnNovaRega.disabled=false;
    }
    else{
        btnNovaRega.disabled=true;
    }
}


btnNovaRega.addEventListener("click", (e) => {
    e.preventDefault(); //previne o comportamento default do botao, nao ha reload desnecessario da pagina
    if (!btnNovaRega.disabled){
        abrirPopupRega();
    }
});
