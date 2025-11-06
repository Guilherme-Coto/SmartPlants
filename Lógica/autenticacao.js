//Script responsável pela autenticação do utilizador

/* Eventos */

//Evento do carregamento da página
document.addEventListener("DOMContentLoaded", verificarSessaoUtilizador);

//Função que verifica se existe algum utilizador com sessão
function verificarSessaoUtilizador(){
    if(localStorage.getItem("user_atual") == null){
        const dialog = document.createElement("dialog"); //cria a dialog
        const span = document.createElement("span");
        span.textContent = "Não está com sessão iniciada no sistema, escolha entre registar um novo utilizador ou entrar em um existente."
        
        //cria a div e os botões
        const divBotoes = document.createElement("div");
        const btnRegistar = document.createElement("button");
        btnRegistar.textContent = "Registar";
        const btnEntrar = document.createElement("button");
        btnEntrar.textContent = "Entrar";

        //cria os eventos que levam para as respectivas páginas
        btnRegistar.addEventListener("click", function(){
            window.location.href = "../Paginas/registo.html";
        });
        btnEntrar.addEventListener("click", function(){
            window.location.href = "../Paginas/login.html";
        });
        
        divBotoes.appendChild(btnEntrar);
        divBotoes.appendChild(btnRegistar);
        
        dialog.appendChild(span);
        dialog.appendChild(divBotoes);

        document.body.appendChild(dialog);
        dialog.showModal();
    }
}