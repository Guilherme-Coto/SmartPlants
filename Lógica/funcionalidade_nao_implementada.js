/*Script para mostrar a mensagem "Função não implementada" */

const DIALOG_ID = "dialog_implementada";

document.addEventListener("DOMContentLoaded", function(){
    Array.from(document.querySelectorAll(".funcao_nao_implementada")).forEach(fni => fni.addEventListener("click", funcao_nao_implementada));
});

//Função que abre a dialog com a mensagem
function funcao_nao_implementada(){
    const dialog = document.createElement("dialog");
    dialog.id = DIALOG_ID;
    const mensagem = document.createElement("p");
    mensagem.textContent = "Função não implementada";
    const btnOk = document.createElement("button");
    btnOk.addEventListener("click", fecharDialog);
    btnOk.textContent = "Ok";

    dialog.appendChild(mensagem);
    dialog.appendChild(btnOk);

    document.body.appendChild(dialog);

    dialog.showModal()
}

//Função que elimina a dialog
function fecharDialog(){
    document.getElementById(DIALOG_ID).remove();
}