//Script responsável por mudar o estado da planta

"use strict";

/* Eventos */
document.addEventListener("DOMContentLoaded", function(){
    setInterval(function(){
        diminuiEstadoDasPlantas(5,5,2);
    }, 30000);
});

//função responsável por diminuir o estado da planta
function diminuiEstadoDasPlantas(percentagem_rega, percentagem_luz, percentagem_fertilizante){
    let user_atual = JSON.parse(localStorage.getItem("user_atual"));
    let plantas = JSON.parse(localStorage.getItem("plantas"));

    //percorre as plantas do utilizador
    for(let i = 0; i < plantas.length; i++){
        if(plantas[i].id_utilizador == user_atual.id){
            if(plantas[i].estado_rega > 0){ //limita a 0
                plantas[i].estado_rega -= percentagem_rega;
            }
            if(plantas[i].estado_fertilizante > 0){
                plantas[i].estado_fertilizante -= percentagem_fertilizante;
            }
        }
    }
    
    localStorage.setItem("plantas", JSON.stringify(plantas)); //volta a guardar as plantas no localstorage
}