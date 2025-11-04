//Script responsável por registar uma nova sessão de utilizador ou iniciar uma existente

import { Utilizador } from "../Modelos/Utilizador.js";

/* IDs dos elementos do HTML */
const FORM_REGISTO = "form_registo";
const FORM_LOGIN = "form_login";

//página de registo (_r)
const NOME_R = "nome_utilizador_r";
const EMAIL_R = "email_utilizador_r";
const PASSWORD_R = "password_utilizador_r";
const SPAN_ERRO = "spn_erro";
const DIV_IMAGENS = "imagens_registo";

//página de registo (_l)
const NOME_L = "nome_utilizador_l";
const EMAIL_L = "email_utilizador_l";
const PASSWORD_L = "password_utilizador_l";

const BTN_LOGOUT = "btn_logout";

let imagemSelecionada; //corresponde à imagem selecionada atual

//Só adiciona o evento caso exista um form de registo ou de login
if(document.getElementById(FORM_REGISTO)){
    document.getElementById(FORM_REGISTO).addEventListener("submit", registar);
    const imagens = document.getElementById(DIV_IMAGENS).querySelectorAll("img"); //vai buscar as imagens todas
    
    for(let i = 0;i < imagens.length; i++){
        imagens[i].addEventListener("click", function(){
            imagens.forEach(i => i.classList.remove("selecionada")); //remove a imagem selecionada anterior
            imagens[i].classList.add("selecionada"); //seleciona a nova imagem
            imagemSelecionada = imagens[i].id; //guarda o id da imagem
        });

        if (i == 0){
            imagemSelecionada == imagens[0]; //seleciona por defeito 
        }
    }

    imagens[0].click();
}
if(document.getElementById(FORM_LOGIN)){
    document.getElementById(FORM_LOGIN).addEventListener("submit", login);
}

if(document.getElementById(BTN_LOGOUT)){
    document.getElementById(BTN_LOGOUT).addEventListener("click", logout);
}

//Função responsável por registar um utilizador
function registar(){
    event.preventDefault();

    let nome = document.getElementById(NOME_R).value;
    let email = document.getElementById(EMAIL_R).value;
    let password = document.getElementById(PASSWORD_R).value;

    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; //vai buscar a lista de utilizadores ao localhost

    if(utilizadores.some(u => u.email == email)){
        document.getElementById(SPAN_ERRO).textContent = "Este email já se encontra registado."
    }
    else{
        let utilizador = new Utilizador(utilizadores.length, nome, email, password, imagemSelecionada);
    
        utilizadores.push(utilizador); //coloca o utilizador na lista
        localStorage.setItem("utilizadores", JSON.stringify(utilizadores)); //guarda na lista de utilizadores
        localStorage.setItem("user_atual", JSON.stringify(utilizador)); //define o utilizador com sessão iniciada

        window.location.href = "../Paginas/meu_jardim.html";
    }
}

//Função responsável por iniciar sessão em um determinado utilizador
function login(){
    event.preventDefault();
    let email = document.getElementById(EMAIL_R).value;
    let password = document.getElementById(PASSWORD_R).value;

    let utilizadores = JSON.parse(localStorage.getItem("utilizadores")) || []; //vai buscar a lista de utilizadores ao localhost
    let utilizador = utilizadores.find(u => u.email == email) //vai procurar o utilizador

    if(utilizador){
        if(utilizador.password == password){
            localStorage.setItem("user_atual", JSON.stringify(utilizador)); //define o utilizador com sessão iniciada
            window.location.href = "../Paginas/meu_jardim.html";
        }
        else{
            document.getElementById(SPAN_ERRO).textContent = "A password que escreveu está incorreta";
        }
    }
    else{
        document.getElementById(SPAN_ERRO).textContent = "Este email não existe.";
    }
}

//Função por terminar sessão em um determinado utilizador
function logout(){
    localStorage.removeItem("user_atual");
    window.location.href = "../Paginas/login.html";
}